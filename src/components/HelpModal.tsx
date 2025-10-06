import { AnimatePresence, motion } from 'framer-motion'
import type { GameDispatch } from '../lib/types'

interface HelpModalProps {
  open: boolean
  dispatch: GameDispatch
}

const HelpModal = ({ open, dispatch }: HelpModalProps) => (
  <AnimatePresence>
    {open && (
      <motion.dialog
        aria-modal
        role="dialog"
        aria-label="How to play Echo Wars"
        className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 backdrop-blur"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="max-h-[80vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-700/60 bg-slate-900/95 p-6 text-left shadow-2xl shadow-slate-900/50"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-white">How to Play</h2>
            <button
              className="rounded-lg border border-slate-700/60 bg-slate-800/80 px-3 py-1 text-sm text-slate-200 hover:border-aura"
              onClick={() => dispatch({ type: 'TOGGLE_MODAL', payload: { modal: 'help', open: false } })}
            >
              Close
            </button>
          </div>
          <section className="mt-4 space-y-4 text-sm leading-relaxed text-slate-300">
            <p>
              Escape the 7×7 grid before your echoes or enemies end you. Each turn you choose one action:
              move or wait. After your choice, the last two actions replay automatically as echoes.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-slate-300">
              <li>Plan ahead—your echoes repeat on every turn!</li>
              <li>Spikes toggle every round. When glowing, they deal damage.</li>
              <li>Sentries chase your current position. If they reach you, you lose 1 HP.</li>
              <li>Echo Breaks clear the queued echoes. Collect runes to earn one.</li>
              <li>Undo lets you rewind a turn, but tokens are limited.</li>
            </ul>
            <div>
              <h3 className="text-base font-semibold text-white">Goal</h3>
              <p>Reach the exit portal before HP reaches 0 or you run out of turns.</p>
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">Controls</h3>
              <p>Arrow keys or WASD to move, Space to wait, E to Echo Break, U to Undo, R to restart.</p>
            </div>
          </section>
        </motion.div>
      </motion.dialog>
    )}
  </AnimatePresence>
)

export default HelpModal
