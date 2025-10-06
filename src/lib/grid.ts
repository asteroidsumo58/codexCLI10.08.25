import { DIRECTIONS, GRID_SIZE, type Tile, type Vec } from './types'

export const withinBounds = ({ x, y }: Vec): boolean =>
  x >= 0 && x < GRID_SIZE && y >= 0 && y < GRID_SIZE

export const toKey = ({ x, y }: Vec): string => `${x},${y}`

export const fromKey = (key: string): Vec => {
  const [x, y] = key.split(',').map(Number)
  return { x, y }
}

export const neighbors = (pos: Vec): Vec[] =>
  Object.values(DIRECTIONS)
    .filter((vec) => !(vec.x === 0 && vec.y === 0))
    .map((delta) => ({ x: pos.x + delta.x, y: pos.y + delta.y }))
    .filter(withinBounds)

export const cloneGrid = (grid: Tile[][]): Tile[][] => grid.map((row) => [...row])

export const manhattan = (a: Vec, b: Vec): number => Math.abs(a.x - b.x) + Math.abs(a.y - b.y)

export const findTiles = (grid: Tile[][], tile: Tile): Vec[] => {
  const found: Vec[] = []
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[y].length; x++) {
      if (grid[y][x] === tile) {
        found.push({ x, y })
      }
    }
  }
  return found
}

export const isWalkable = (grid: Tile[][], pos: Vec): boolean => {
  if (!withinBounds(pos)) return false
  const tile = grid[pos.y][pos.x]
  return tile !== 'WALL'
}

