import type { Dispatch } from 'react'

export type Vec = { x: number; y: number }

export type Action = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT' | 'WAIT'

export type Tile = 'FLOOR' | 'WALL' | 'SPIKE' | 'EXIT' | 'RUNE'

export type Difficulty = 'EASY' | 'NORMAL' | 'HARD'

export interface Enemy {
  id: string
  pos: Vec
}

export type EchoQueue = [Action, Action]

export interface PlayerState {
  pos: Vec
  hp: number
}

export interface LevelState {
  grid: Tile[][]
  player: PlayerState
  exit: Vec
  enemies: Enemy[]
  spikesOn: Set<string>
  spikesActive: Set<string>
  runes: Vec[]
}

export interface ModalsState {
  help: boolean
  settings: boolean
  win: boolean
  gameOver: boolean
  pause: boolean
}

export type GameStatus = 'PLAYING' | 'WON' | 'LOST'

export interface GameState {
  grid: Tile[][]
  player: PlayerState
  exit: Vec
  enemies: Enemy[]
  spikesOn: Set<string>
  spikesActive: Set<string>
  runes: Vec[]
  echoes: EchoQueue
  echoBreaks: number
  undoTokens: number
  turn: number
  turnLimit: number
  level: number
  score: number
  difficulty: Difficulty
  rngSeed: number
  historyStack: GameSnapshot[]
  bestScore: number
  bestLevel: number
  audioOn: boolean
  lastAction: Action
  modals: ModalsState
  maxTurns: number
  status: GameStatus
  hasReachedExit: boolean
}

export interface GameSnapshot {
  state: Omit<GameState, 'historyStack'>
}

export interface LevelGenerationConfig {
  difficulty: Difficulty
  level: number
  seed: number
}

export interface LevelConfig {
  enemies: number
  spikes: number
  runes: number
  turnLimit: number
}

export interface PersistedSettings {
  difficulty: Difficulty
  audioOn: boolean
}

export interface ScoreRecord {
  bestScore: number
  bestLevel: number
}

export type GameActionType =
  | 'PLAYER_ACT'
  | 'ECHO_BREAK'
  | 'UNDO'
  | 'RESTART_LEVEL'
  | 'NEXT_LEVEL'
  | 'SET_DIFFICULTY'
  | 'TOGGLE_MODAL'
  | 'SET_AUDIO'
  | 'HYDRATE'

export interface GameAction {
  type: GameActionType
  payload?: unknown
}

export type GameDispatch = Dispatch<GameAction>

export const GRID_SIZE = 7
export const PLAYER_HP = 3

export const ACTIONS: Action[] = ['UP', 'DOWN', 'LEFT', 'RIGHT', 'WAIT']

export const DIRECTIONS: Record<Action, Vec> = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
  WAIT: { x: 0, y: 0 },
}

export const difficultyConfig: Record<Difficulty, LevelConfig> = {
  EASY: {
    enemies: 2,
    spikes: 6,
    runes: 1,
    turnLimit: 35,
  },
  NORMAL: {
    enemies: 3,
    spikes: 8,
    runes: 1,
    turnLimit: 30,
  },
  HARD: {
    enemies: 4,
    spikes: 10,
    runes: 0,
    turnLimit: 25,
  },
}

export const MAX_HISTORY = 15

export const LOCAL_STORAGE_KEYS = {
  BEST_SCORE: 'echoWars:bestScore',
  BEST_LEVEL: 'echoWars:bestLevel',
  SETTINGS: 'echoWars:settings',
  AUDIO: 'echoWars:audioOn',
} as const

export type ModalKey = keyof ModalsState

