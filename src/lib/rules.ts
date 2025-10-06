import { cloneGrid, isWalkable, manhattan, neighbors, toKey } from './grid'
import {
  DIRECTIONS,
  MAX_HISTORY,
  PLAYER_HP,
  type Action,
  type Enemy,
  type GameSnapshot,
  type GameState,
  type Vec,
  difficultyConfig,
} from './types'
import { genLevel, seedFromTime } from './level'

export const createInitialState = (
  difficulty: GameState['difficulty'] = 'NORMAL',
  level = 1,
  seed = seedFromTime(),
): GameState => {
  const base = genLevel({ difficulty, level, seed })
  const turnLimit = difficultyConfig[difficulty].turnLimit + 5 * (level - 1)
  return {
    grid: base.grid,
    player: { pos: base.player, hp: PLAYER_HP },
    exit: base.exit,
    enemies: base.enemies.map((pos, idx) => ({ id: `enemy-${idx}`, pos })),
    spikesOn: base.spikesOn,
    spikesActive: base.spikesActive,
    runes: base.runes,
    echoes: ['WAIT', 'WAIT'],
    echoBreaks: base.runes.length,
    undoTokens: 3,
    turn: 0,
    turnLimit,
    maxTurns: turnLimit,
    level,
    score: 0,
    difficulty,
    rngSeed: seed,
    historyStack: [],
    bestScore: 0,
    bestLevel: 1,
    audioOn: false,
    lastAction: 'WAIT',
    modals: { help: false, settings: false, win: false, gameOver: false, pause: false },
    status: 'PLAYING',
    hasReachedExit: false,
  }
}

export const cloneStateForUndo = (state: GameState): GameSnapshot => ({
  state: {
    ...state,
    grid: cloneGrid(state.grid),
    player: { ...state.player },
    enemies: state.enemies.map((enemy) => ({ ...enemy })),
    spikesOn: new Set(state.spikesOn),
    spikesActive: new Set(state.spikesActive),
    runes: state.runes.map((r) => ({ ...r })),
    echoes: [...state.echoes],
    historyStack: [],
  },
})

const applyMove = (pos: Vec, delta: Vec): Vec => ({ x: pos.x + delta.x, y: pos.y + delta.y })

const collideSpikes = (state: GameState, pos: Vec): boolean => state.spikesOn.has(toKey(pos))

const collideEnemies = (enemies: Enemy[], pos: Vec): boolean =>
  enemies.some((enemy) => enemy.pos.x === pos.x && enemy.pos.y === pos.y)

const collideExit = (state: GameState, pos: Vec): boolean => pos.x === state.exit.x && pos.y === state.exit.y

export const stepPlayer = (state: GameState, action: Action): GameState => {
  const delta = DIRECTIONS[action]
  const target = applyMove(state.player.pos, delta)
  if (!isWalkable(state.grid, target)) {
    return {
      ...state,
      lastAction: action,
    }
  }
  const runesLeft = state.runes.filter((rune) => !(rune.x === target.x && rune.y === target.y))
  const collectedRune = runesLeft.length !== state.runes.length
  const newState: GameState = {
    ...state,
    player: { ...state.player, pos: target },
    runes: runesLeft,
    echoBreaks: collectedRune ? state.echoBreaks + 1 : state.echoBreaks,
    lastAction: action,
  }
  return newState
}

export const applyEchoes = (state: GameState): GameState => {
  let updated = { ...state }
  for (const echo of state.echoes) {
    updated = stepPlayer(updated, echo)
  }
  return updated
}

export const toggleSpikes = (state: GameState): GameState => {
  const { spikesOn, spikesActive } = state
  const nextOn = new Set<string>()
  const nextActive = new Set<string>()
  for (const key of spikesActive) {
    if (spikesOn.has(key)) {
      nextActive.add(key)
    } else {
      nextOn.add(key)
    }
  }
  return {
    ...state,
    spikesOn: nextOn,
    spikesActive: nextActive,
  }
}

const moveEnemyTowardPlayer = (grid: Tile[][], player: Vec, enemy: Enemy): Vec => {
  const options = neighbors(enemy.pos)
    .filter((candidate) => isWalkable(grid, candidate))
    .sort((a, b) => manhattan(a, player) - manhattan(b, player))
  return options[0] ?? enemy.pos
}

export const moveEnemies = (state: GameState): GameState => {
  const nextEnemies = state.enemies.map((enemy) => ({
    ...enemy,
    pos: moveEnemyTowardPlayer(state.grid, state.player.pos, enemy),
  }))
  return {
    ...state,
    enemies: nextEnemies,
  }
}

export const updateEchoHistory = (state: GameState, current: Action): EchoUpdate => {
  const [last, prev] = state.echoes
  return {
    echoes: [current, last],
    previous: { last, prev },
  }
}

interface EchoUpdate {
  echoes: [Action, Action]
  previous: { last: Action; prev: Action }
}

export const checkWin = (state: GameState): boolean => collideExit(state, state.player.pos)

export const checkLose = (state: GameState): boolean => state.player.hp <= 0 || state.turn >= state.turnLimit

export const scoreFor = (state: GameState): number => state.player.hp * 10 + (state.turnLimit - state.turn)

export const applyDamage = (state: GameState): GameState => {
  let hp = state.player.hp
  if (collideSpikes(state, state.player.pos)) {
    hp -= 1
  }
  if (collideEnemies(state.enemies, state.player.pos)) {
    hp -= 1
  }
  return {
    ...state,
    player: { ...state.player, hp },
  }
}

export const advanceTurn = (state: GameState): GameState => {
  const snapshot = cloneStateForUndo(state)
  const historyStack = [snapshot, ...state.historyStack].slice(0, MAX_HISTORY)

  const stateAfterPlayer = stepPlayer(state, state.lastAction)
  const stateAfterEchoes = applyEchoes(stateAfterPlayer)
  const stateAfterSpikes = toggleSpikes(stateAfterEchoes)
  const stateAfterEnemies = moveEnemies(stateAfterSpikes)
  const damaged = applyDamage(stateAfterEnemies)
  const { echoes } = updateEchoHistory(damaged, state.lastAction)

  return {
    ...damaged,
    echoes,
    turn: damaged.turn + 1,
    historyStack,
  }
}

export const performAction = (state: GameState, action: Action): GameState => {
  const withAction = { ...state, lastAction: action }
  const advanced = advanceTurn(withAction)
  return advanced
}

export const applyEchoBreak = (state: GameState): GameState => {
  if (state.echoBreaks <= 0) return state
  return {
    ...state,
    echoes: ['WAIT', 'WAIT'],
    echoBreaks: state.echoBreaks - 1,
  }
}

export const undoTurn = (state: GameState): GameState => {
  if (state.undoTokens <= 0 || state.historyStack.length === 0) return state
  const [previous, ...rest] = state.historyStack
  return {
    ...previous.state,
    historyStack: rest,
    undoTokens: state.undoTokens - 1,
  }
}

export const applyRuneConsumption = (state: GameState): GameState => {
  const playerKey = toKey(state.player.pos)
  if (!state.runes.some((rune) => toKey(rune) === playerKey)) {
    return state
  }
  return {
    ...state,
    runes: state.runes.filter((rune) => toKey(rune) !== playerKey),
    echoBreaks: state.echoBreaks + 1,
  }
}

export const generateNextLevel = (state: GameState): GameState => {
  const seed = (state.rngSeed * 48271) % 0x7fffffff
  const level = state.level + 1
  const base = genLevel({ difficulty: state.difficulty, level, seed })
  const turnLimit = difficultyConfig[state.difficulty].turnLimit + 5 * (level - 1)
  return {
    ...state,
    grid: base.grid,
    player: { pos: base.player, hp: PLAYER_HP },
    exit: base.exit,
    enemies: base.enemies.map((pos, idx) => ({ id: `enemy-${level}-${idx}`, pos })),
    spikesOn: base.spikesOn,
    spikesActive: base.spikesActive,
    runes: base.runes,
    echoes: ['WAIT', 'WAIT'],
    echoBreaks: base.runes.length,
    undoTokens: 3,
    turn: 0,
    turnLimit,
    maxTurns: turnLimit,
    level,
    rngSeed: seed,
    historyStack: [],
    lastAction: 'WAIT',
    status: 'PLAYING',
    hasReachedExit: false,
  }
}

