import { motion } from 'framer-motion'
import type { GameDispatch } from '../lib/types'

interface HeaderProps {
  dispatch: GameDispatch
}

const Header = ({ dispatch }: HeaderProps) => (
  <header className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-700/60 bg-slate-900/60 p-4 shadow-lg shadow-slate-900/40 backdrop-blur">
    <div className="flex items-center gap-3">
      <motion.div
        className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-aura/80 to-portal/80 shadow-glow"
        animate={{ rotate: [0, 6, -6, 0], scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 6 }}
      >
        <span className="text-2xl" role="img" aria-label="Player pawn">
          ♟️
        </span>
      </motion.div>
      <div>
        <h1 className="text-3xl font-semibold tracking-wide text-white">Echo Wars</h1>
        <p className="text-sm text-slate-400">Plan ahead. Survive your echoes.</p>
      </div>
    </div>
    <div className="flex flex-wrap items-center gap-3">
      <button
        className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:border-aura hover:text-white"
        onClick={() => dispatch({ type: 'RESTART_LEVEL' })}
      >
        ⟲ Reset
      </button>
      <button
        className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:border-aura hover:text-white"
        onClick={() => dispatch({ type: 'TOGGLE_MODAL', payload: { modal: 'help' } })}
      >
        ❓ Help
      </button>
      <button
        className="rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-sm font-semibold text-slate-200 transition hover:border-aura hover:text-white"
        onClick={() => dispatch({ type: 'TOGGLE_MODAL', payload: { modal: 'settings' } })}
      >
        ⚙️ Settings
      </button>
    </div>
  </header>
)

export default Header
