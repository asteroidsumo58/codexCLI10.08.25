import { describe, expect, it } from 'vitest'
import { createInitialState, performAction, applyEchoBreak, undoTurn } from '../lib/rules'

describe('Echo Wars rules', () => {
  it('initial state has wait echoes', () => {
    const state = createInitialState('NORMAL', 1, 123)
    expect(state.echoes).toEqual(['WAIT', 'WAIT'])
  })

  it('collecting runes grants echo break', () => {
    let state = createInitialState('EASY', 1, 456)
    state = {
      ...state,
      runes: [{ x: state.player.pos.x + 1, y: state.player.pos.y }],
    }
    state = performAction(state, 'RIGHT')
    expect(state.echoBreaks).toBeGreaterThan(0)
  })

  it('undo consumes token when history exists', () => {
    let state = createInitialState('NORMAL', 1, 789)
    state = performAction(state, 'WAIT')
    const before = state.undoTokens
    const after = undoTurn(state)
    expect(after.undoTokens).toBe(before - 1)
  })

  it('echo break reduces counter when used', () => {
    let state = createInitialState('NORMAL', 1, 1010)
    state = { ...state, echoBreaks: 2 }
    state = applyEchoBreak(state)
    expect(state.echoBreaks).toBe(1)
  })
})
