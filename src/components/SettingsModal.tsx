import { AnimatePresence, motion } from 'framer-motion'
import type { GameDispatch, GameState } from '../lib/types'

interface SettingsModalProps {
  state: GameState
  open: boolean
  dispatch: GameDispatch
}

const difficulties: GameState['difficulty'][] = ['EASY', 'NORMAL', 'HARD']

const SettingsModal = ({ state, open, dispatch }: SettingsModalProps) => (
  <AnimatePresence>
    {open && (
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="w-full max-w-lg rounded-2xl border border-slate-700/60 bg-slate-900/95 p-6 text-slate-100 shadow-2xl shadow-slate-900/50"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
        >
          <header className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">Settings</h2>
            <button
              className="rounded-lg border border-slate-700/60 bg-slate-800/80 px-3 py-1 text-sm text-slate-200 hover:border-aura"
              onClick={() => dispatch({ type: 'TOGGLE_MODAL', payload: { modal: 'settings', open: false } })}
            >
              Close
            </button>
          </header>
          <section className="mt-6 space-y-6 text-sm">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Difficulty</h3>
              <div className="mt-2 grid grid-cols-3 gap-3">
                {difficulties.map((difficulty) => (
                  <button
                    key={difficulty}
                    className={`rounded-lg border px-3 py-2 text-sm font-semibold transition focus-visible:ring focus-visible:ring-portal/60 ${
                      difficulty === state.difficulty
                        ? 'border-aura bg-aura/20 text-white'
                        : 'border-slate-700/60 bg-slate-800/80 text-slate-200 hover:border-aura'
                    }`}
                    onClick={() => dispatch({ type: 'SET_DIFFICULTY', payload: difficulty })}
                  >
                    {difficulty}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-400">Audio</h3>
              <label className="mt-1 flex items-center gap-2 text-slate-200">
                <input
                  type="checkbox"
                  checked={state.audioOn}
                  onChange={(event) => dispatch({ type: 'SET_AUDIO', payload: event.target.checked })}
                  className="h-4 w-4 rounded border-slate-600 bg-slate-800 text-aura focus-visible:ring focus-visible:ring-portal/60"
                />
                Enable sound effects
              </label>
            </div>
          </section>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
)

export default SettingsModal
