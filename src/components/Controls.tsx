import type { GameDispatch, GameState, Action } from '../lib/types'

const controls: { label: string; action: Action | 'ECHO_BREAK' | 'UNDO' | 'RESTART_LEVEL' }[] = [
  { label: 'Up', action: 'UP' },
  { label: 'Left', action: 'LEFT' },
  { label: 'Wait', action: 'WAIT' },
  { label: 'Right', action: 'RIGHT' },
  { label: 'Down', action: 'DOWN' },
]

interface ControlsProps {
  state: GameState
  dispatch: GameDispatch
}

const Controls = ({ state, dispatch }: ControlsProps) => (
  <section className="flex w-full max-w-lg flex-col gap-4 rounded-xl border border-slate-700/60 bg-slate-900/60 p-4 shadow-lg shadow-slate-900/40">
    <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">On-screen Controls</h2>
    <div className="grid grid-cols-3 gap-3">
      {controls.map(({ label, action }) => (
        <button
          key={label}
          className="rounded-lg border border-slate-700/60 bg-slate-800/80 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-aura/80 hover:text-white focus-visible:ring focus-visible:ring-portal/60"
          onClick={() => dispatch({ type: 'PLAYER_ACT', payload: action })}
          aria-label={`Move ${label}`}
        >
          {label}
        </button>
      ))}
    </div>
    <div className="grid grid-cols-2 gap-3">
      <button
        className="rounded-lg border border-aura/50 bg-aura/20 px-4 py-3 text-sm font-semibold text-aura transition hover:border-aura hover:bg-aura/30 hover:text-white"
        onClick={() => dispatch({ type: 'ECHO_BREAK' })}
        disabled={state.echoBreaks <= 0}
      >
        Echo Break ({state.echoBreaks})
      </button>
      <button
        className="rounded-lg border border-slate-700/60 bg-slate-800/80 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-aura/80 hover:text-white"
        onClick={() => dispatch({ type: 'UNDO' })}
        disabled={state.undoTokens <= 0}
      >
        Undo ({state.undoTokens})
      </button>
      <button
        className="col-span-2 rounded-lg border border-slate-700/60 bg-slate-800/80 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-aura/80 hover:text-white"
        onClick={() => dispatch({ type: 'RESTART_LEVEL' })}
      >
        Restart Level
      </button>
    </div>
  </section>
)

export default Controls
