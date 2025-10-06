import type { GameAction, GameState, ModalKey, Action as PlayerAction } from '../lib/types'
import { ACTIONS, difficultyConfig } from '../lib/types'
import {
  applyEchoBreak,
  applyRuneConsumption,
  checkLose,
  checkWin,
  createInitialState,
  generateNextLevel,
  performAction,
  scoreFor,
  undoTurn,
} from '../lib/rules'
import { loadAudioSetting, loadBestLevel, loadBestScore, loadSettings, persistAudioSetting, persistBestLevel, persistBestScore, persistSettings } from '../utils/storage'

const updateScore = (state: GameState): GameState => {
  const score = scoreFor(state)
  const nextBestScore = Math.max(state.bestScore, score)
  const nextBestLevel = Math.max(state.bestLevel, state.level)
  if (nextBestScore > state.bestScore) persistBestScore(nextBestScore)
  if (nextBestLevel > state.bestLevel) persistBestLevel(nextBestLevel)
  return {
    ...state,
    score,
    bestScore: nextBestScore,
    bestLevel: nextBestLevel,
  }
}

const finalizeTurn = (state: GameState): GameState => {
  const evaluated = updateScore(state)
  if (checkWin(evaluated)) {
    return {
      ...evaluated,
      status: 'WON',
      hasReachedExit: true,
      modals: { ...evaluated.modals, win: true },
    }
  }
  if (checkLose(evaluated)) {
    return {
      ...evaluated,
      status: 'LOST',
      modals: { ...evaluated.modals, gameOver: true },
    }
  }
  return evaluated
}

export const hydrateState = (): GameState => {
  const settings = loadSettings()
  const base = createInitialState(settings.difficulty)
  return {
    ...base,
    bestScore: loadBestScore(),
    bestLevel: loadBestLevel(),
    audioOn: loadAudioSetting(),
  }
}

export const gameReducer = (state: GameState, action: GameAction): GameState => {
  switch (action.type) {
    case 'PLAYER_ACT': {
      const payload = action.payload as PlayerAction
      if (!ACTIONS.includes(payload)) return state
      const progressed = performAction(state, payload)
      const withRunes = applyRuneConsumption(progressed)
      return finalizeTurn(withRunes)
    }
    case 'ECHO_BREAK': {
      return {
        ...applyEchoBreak(state),
        status: 'PLAYING',
      }
    }
    case 'UNDO': {
      return undoTurn(state)
    }
    case 'RESTART_LEVEL': {
      const restart = createInitialState(state.difficulty, state.level, state.rngSeed)
      return {
        ...restart,
        bestScore: state.bestScore,
        bestLevel: state.bestLevel,
        audioOn: state.audioOn,
      }
    }
    case 'NEXT_LEVEL': {
      const next = generateNextLevel(state)
      return {
        ...next,
        score: state.score,
        bestScore: state.bestScore,
        bestLevel: state.bestLevel,
        audioOn: state.audioOn,
      }
    }
    case 'SET_DIFFICULTY': {
      const difficulty = action.payload as GameState['difficulty']
      if (!difficultyConfig[difficulty]) return state
      const restart = createInitialState(difficulty)
      persistSettings({ difficulty, audioOn: state.audioOn })
      return {
        ...restart,
        bestScore: state.bestScore,
        bestLevel: state.bestLevel,
        audioOn: state.audioOn,
      }
    }
    case 'SET_AUDIO': {
      const audioOn = Boolean(action.payload)
      persistAudioSetting(audioOn)
      return { ...state, audioOn }
    }
    case 'TOGGLE_MODAL': {
      const { modal, open } = action.payload as { modal: ModalKey; open?: boolean }
      return {
        ...state,
        modals: {
          ...state.modals,
          [modal]: open ?? !state.modals[modal],
        },
      }
    }
    case 'HYDRATE': {
      return hydrateState()
    }
    default:
      return state
  }
}

