import { useEffect } from 'react'
import type { GameDispatch } from '../lib/types'

const KEY_TO_ACTION: Record<string, 'UP' | 'DOWN' | 'LEFT' | 'RIGHT' | 'WAIT'> = {
  ArrowUp: 'UP',
  ArrowDown: 'DOWN',
  ArrowLeft: 'LEFT',
  ArrowRight: 'RIGHT',
  w: 'UP',
  W: 'UP',
  s: 'DOWN',
  S: 'DOWN',
  a: 'LEFT',
  A: 'LEFT',
  d: 'RIGHT',
  D: 'RIGHT',
}

interface KeyboardOptions {
  dispatch: GameDispatch
}

export const useKeyboard = ({ dispatch }: KeyboardOptions): void => {
  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.repeat) return
      const key = event.key
      if (key in KEY_TO_ACTION) {
        event.preventDefault()
        dispatch({ type: 'PLAYER_ACT', payload: KEY_TO_ACTION[key] })
        return
      }
      switch (key) {
        case ' ': {
          event.preventDefault()
          dispatch({ type: 'PLAYER_ACT', payload: 'WAIT' })
          break
        }
        case 'e':
        case 'E':
          dispatch({ type: 'ECHO_BREAK' })
          break
        case 'u':
        case 'U':
          dispatch({ type: 'UNDO' })
          break
        case 'r':
        case 'R':
          dispatch({ type: 'RESTART_LEVEL' })
          break
        case 'Enter':
          dispatch({ type: 'NEXT_LEVEL' })
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeydown)
    return () => {
      window.removeEventListener('keydown', handleKeydown)
    }
  }, [dispatch])
}

