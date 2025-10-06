import { motion } from 'framer-motion'
import type { Action, EchoQueue as EchoQueueType } from '../lib/types'

interface EchoQueueProps {
  echoes: EchoQueueType
  lastAction: Action
}

const actionLabel: Record<Action, string> = {
  UP: 'Up',
  DOWN: 'Down',
  LEFT: 'Left',
  RIGHT: 'Right',
  WAIT: 'Wait',
}

const EchoQueue = ({ echoes, lastAction }: EchoQueueProps) => (
  <div className="flex w-full max-w-lg flex-col gap-3 rounded-xl border border-slate-700/60 bg-slate-900/60 p-4 shadow-lg shadow-slate-900/40">
    <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Action Timeline</h2>
    <div className="grid grid-cols-3 gap-3">
      {[
        { label: 'Current', action: lastAction, highlight: true },
        { label: 'Echo 1', action: echoes[0] },
        { label: 'Echo 2', action: echoes[1] },
      ].map(({ label, action, highlight }) => (
        <motion.div
          key={label}
          className={`flex flex-col items-center gap-2 rounded-lg border border-slate-700/60 bg-slate-900/80 px-3 py-4 text-center ${
            highlight ? 'shadow-glow' : ''
          }`}
          initial={{ opacity: 0.6, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <span className="text-xs uppercase tracking-wide text-slate-400">{label}</span>
          <span className="text-xl font-semibold text-white">{actionLabel[action]}</span>
        </motion.div>
      ))}
    </div>
  </div>
)

export default EchoQueue
