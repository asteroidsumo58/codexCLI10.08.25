import { AnimatePresence, motion } from 'framer-motion'
import type { GameDispatch, GameState } from '../lib/types'

interface WinModalProps {
  state: GameState
  open: boolean
  dispatch: GameDispatch
}

const WinModal = ({ state, open, dispatch }: WinModalProps) => (
  <AnimatePresence>
    {open && (
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="w-full max-w-md rounded-2xl border border-portal/40 bg-slate-900/95 p-6 text-center text-slate-100 shadow-2xl shadow-portal/20"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
        >
          <motion.div
            className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-portal/50 bg-portal/20 text-3xl"
            animate={{ rotate: [0, 8, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ✨
          </motion.div>
          <h2 className="text-2xl font-semibold text-portal">Resonance Achieved!</h2>
          <p className="mt-2 text-sm text-slate-300">
            Score: <span className="text-white">{state.score}</span> • Level Cleared: <span className="text-white">{state.level}</span>
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <button
              className="rounded-lg border border-aura/50 bg-aura/20 px-4 py-2 text-sm font-semibold text-white transition hover:border-aura"
              onClick={() => dispatch({ type: 'NEXT_LEVEL' })}
            >
              Advance to Next Level
            </button>
            <button
              className="rounded-lg border border-slate-700/60 bg-slate-800/80 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-aura"
              onClick={() => dispatch({ type: 'RESTART_LEVEL' })}
            >
              Replay Level
            </button>
          </div>
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
)

export default WinModal
