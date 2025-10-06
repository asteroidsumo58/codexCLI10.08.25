import { motion } from 'framer-motion'
import type { GameState } from '../lib/types'

interface HUDProps {
  state: GameState
}

const Stat = ({ label, value }: { label: string; value: string | number }) => (
  <div className="flex flex-col rounded-lg border border-slate-700/60 bg-slate-900/60 p-3 shadow shadow-slate-900/40">
    <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</span>
    <span className="text-lg font-semibold text-white">{value}</span>
  </div>
)

const HUD = ({ state }: HUDProps) => (
  <aside className="grid flex-shrink-0 grid-cols-2 gap-3 rounded-xl border border-slate-700/60 bg-slate-900/60 p-4 shadow-lg shadow-slate-900/40 backdrop-blur lg:w-72">
    <div className="col-span-2 flex items-center gap-3 rounded-lg border border-slate-700/60 bg-slate-900 p-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-slate-800 text-2xl">
        ❤️
      </div>
      <div>
        <p className="text-sm text-slate-400">HP</p>
        <motion.p
          key={state.player.hp}
          initial={{ scale: 1.1, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-2xl font-bold"
        >
          {state.player.hp}
        </motion.p>
      </div>
    </div>
    <Stat label="Turns" value={`${state.turn}/${state.turnLimit}`} />
    <Stat label="Score" value={state.score} />
    <Stat label="Level" value={state.level} />
    <Stat label="Echo Breaks" value={state.echoBreaks} />
    <Stat label="Undo" value={state.undoTokens} />
    <Stat label="Best Score" value={state.bestScore} />
    <Stat label="Best Level" value={state.bestLevel} />
  </aside>
)

export default HUD
