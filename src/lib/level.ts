import { RNG } from './rng'
import { cloneGrid, isWalkable, neighbors, toKey } from './grid'
import {
  type Difficulty,
  type LevelConfig,
  type LevelGenerationConfig,
  type Tile,
  type Vec,
  difficultyConfig,
  GRID_SIZE,
} from './types'

interface LevelLayout {
  grid: Tile[][]
  player: Vec
  exit: Vec
  enemies: Vec[]
  spikes: Vec[]
  runes: Vec[]
}

const FLOOR: Tile = 'FLOOR'

const createEmptyGrid = (): Tile[][] =>
  Array.from({ length: GRID_SIZE }, () => Array.from({ length: GRID_SIZE }, () => FLOOR))

const placeWalls = (rng: RNG, grid: Tile[][], density = 0.18): Tile[][] => {
  const updated = cloneGrid(grid)
  const totalCells = GRID_SIZE * GRID_SIZE
  const wallCount = Math.floor(totalCells * density)
  let placed = 0
  while (placed < wallCount) {
    const x = rng.int(GRID_SIZE)
    const y = rng.int(GRID_SIZE)
    if (updated[y][x] === FLOOR) {
      updated[y][x] = 'WALL'
      placed++
    }
  }
  return updated
}

const pickValidTile = (rng: RNG, grid: Tile[][], occupied: Set<string>): Vec => {
  while (true) {
    const x = rng.int(GRID_SIZE)
    const y = rng.int(GRID_SIZE)
    const tile = grid[y][x]
    const key = toKey({ x, y })
    if (tile === 'FLOOR' && !occupied.has(key)) {
      occupied.add(key)
      return { x, y }
    }
  }
}

const floodFill = (grid: Tile[][], start: Vec): Set<string> => {
  const visited = new Set<string>()
  const queue: Vec[] = [start]
  while (queue.length) {
    const current = queue.shift()!
    const key = toKey(current)
    if (visited.has(key)) continue
    visited.add(key)
    for (const next of neighbors(current)) {
      if (!visited.has(toKey(next)) && isWalkable(grid, next)) {
        queue.push(next)
      }
    }
  }
  return visited
}

const ensureReachability = (layout: LevelLayout): LevelLayout => {
  const reachable = floodFill(layout.grid, layout.player)
  const occupied = new Set<string>([
    toKey(layout.player),
    toKey(layout.exit),
    ...layout.enemies.map(toKey),
  ])

  const adjust = (vecs: Vec[]): Vec[] =>
    vecs.map((vec) => {
      if (reachable.has(toKey(vec))) return vec
      let fallback = vec
      for (const neighbor of neighbors(vec)) {
        if (reachable.has(toKey(neighbor)) && !occupied.has(toKey(neighbor))) {
          fallback = neighbor
          break
        }
      }
      return fallback
    })

  return {
    ...layout,
    enemies: adjust(layout.enemies),
    runes: adjust(layout.runes),
    spikes: adjust(layout.spikes),
  }
}

const generateLayout = (config: LevelGenerationConfig, levelConfig: LevelConfig): LevelLayout => {
  const rng = new RNG(config.seed)
  let grid = createEmptyGrid()
  grid = placeWalls(rng, grid, 0.18 + config.level * 0.02)

  const occupied = new Set<string>()
  const player = pickValidTile(rng, grid, occupied)
  const exit = pickValidTile(rng, grid, occupied)

  const enemies = Array.from({ length: levelConfig.enemies }, () => pickValidTile(rng, grid, occupied))
  const spikes = Array.from({ length: levelConfig.spikes }, () => pickValidTile(rng, grid, occupied))
  const runeCount = levelConfig.runes === 0 ? 0 : Math.max(1, levelConfig.runes - (config.level > 1 ? 1 : 0))
  const runes = Array.from({ length: runeCount }, () => pickValidTile(rng, grid, occupied))

  grid[player.y][player.x] = 'FLOOR'
  grid[exit.y][exit.x] = 'EXIT'
  runes.forEach(({ x, y }) => {
    grid[y][x] = 'RUNE'
  })
  spikes.forEach(({ x, y }) => {
    grid[y][x] = 'SPIKE'
  })

  const layout = ensureReachability({ grid, player, exit, enemies, spikes, runes })

  return layout
}

export interface GeneratedLevel {
  grid: Tile[][]
  player: Vec
  exit: Vec
  enemies: Vec[]
  spikesOn: Set<string>
  spikesActive: Set<string>
  runes: Vec[]
}

export const genLevel = (config: LevelGenerationConfig): GeneratedLevel => {
  const levelConfig = difficultyConfig[config.difficulty]
  const layout = generateLayout(config, levelConfig)
  const spikeKeys = layout.spikes.map(toKey)
  return {
    grid: layout.grid,
    player: layout.player,
    exit: layout.exit,
    enemies: layout.enemies,
    runes: layout.runes,
    spikesActive: new Set(spikeKeys),
    spikesOn: new Set<string>(),
  }
}

export const rerollSeed = (seed: number): number => (seed * 9301 + 49297) % 233280

export const seedFromTime = (): number => Math.floor(Date.now() % 1000000)

export const difficultyFromString = (value: string | null | undefined): Difficulty => {
  if (value === 'EASY' || value === 'NORMAL' || value === 'HARD') {
    return value
  }
  return 'NORMAL'
}

export const safeVec = (vec: Vec): Vec => ({ x: Math.max(0, Math.min(GRID_SIZE - 1, vec.x)), y: Math.max(0, Math.min(GRID_SIZE - 1, vec.y)) })

export const clampTurnLimit = (base: number, level: number): number => Math.max(15, base - level)

