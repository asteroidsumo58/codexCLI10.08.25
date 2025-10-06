import { motion } from 'framer-motion'
import type { GameDispatch, GameState, Tile } from '../lib/types'
import { toKey } from '../lib/grid'

interface BoardProps {
  state: GameState
  dispatch: GameDispatch
}

const tileClass: Record<Tile, string> = {
  FLOOR: 'bg-slate-800/60',
  WALL: 'bg-slate-900/80 border border-slate-700/80',
  SPIKE: 'bg-gradient-to-br from-slate-900 to-slate-800 relative overflow-hidden',
  EXIT: 'bg-gradient-to-br from-portal/30 via-portal/10 to-portal/30 shadow-pulse',
  RUNE: 'bg-gradient-to-br from-rune/30 to-rune/10',
}

const renderSpikes = (active: boolean) => (
  <motion.div
    className={`absolute inset-0 flex items-center justify-center ${active ? 'text-ember' : 'text-slate-600'}`}
    initial={{ opacity: 0.6 }}
    animate={{ opacity: active ? 1 : 0.5, rotate: active ? [0, 12, 0] : 0 }}
    transition={{ duration: 0.6, repeat: active ? Infinity : 0 }}
  >
    ⚔️
  </motion.div>
)

const entityIcon = (type: 'PLAYER' | 'ENEMY' | 'EXIT' | 'RUNE') => {
  switch (type) {
    case 'PLAYER':
      return (
        <motion.span
          role="img"
          aria-label="Player"
          initial={{ scale: 0.9 }}
          animate={{ scale: [1, 1.08, 1], filter: ['drop-shadow(0 0 4px rgba(56,189,248,0.9))', 'drop-shadow(0 0 14px rgba(56,189,248,0.7))', 'drop-shadow(0 0 4px rgba(56,189,248,0.9))'] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="text-3xl"
        >
          ♟️
        </motion.span>
      )
    case 'ENEMY':
      return (
        <motion.span
          role="img"
          aria-label="Sentry"
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 0.6, repeat: Infinity }}
          className="text-2xl"
        >
          💀
        </motion.span>
      )
    case 'EXIT':
      return (
        <motion.div
          className="flex h-full w-full items-center justify-center"
          animate={{ scale: [1, 1.05, 1], opacity: [0.9, 1, 0.9] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-portal text-3xl">⛬</span>
        </motion.div>
      )
    case 'RUNE':
      return (
        <motion.span
          role="img"
          aria-label="Rune"
          animate={{ rotate: [0, 6, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="text-2xl text-rune"
        >
          ✶
        </motion.span>
      )
  }
}

const Board = ({ state }: BoardProps) => {
  const { grid, player, enemies, exit, runes, spikesOn, spikesActive } = state
  const enemyPositions = new Map<string, boolean>()
  enemies.forEach((enemy) => {
    enemyPositions.set(toKey(enemy.pos), true)
  })
  const runePositions = new Map<string, boolean>()
  runes.forEach((rune) => {
    runePositions.set(toKey(rune), true)
  })
  return (
    <div className="aspect-square w-full rounded-2xl bg-slate-900/80 p-4 shadow-2xl shadow-slate-900/60">
      <div className="grid h-full grid-cols-board gap-1">
        {grid.map((row, y) =>
          row.map((tile, x) => {
            const key = `${x},${y}`
            const isPlayer = player.pos.x === x && player.pos.y === y
            const isEnemy = enemyPositions.has(key)
            const isExit = exit.x === x && exit.y === y
            const isRune = runePositions.has(key)
            const spikeActive = spikesActive.has(key)
            const spikeOn = spikesOn.has(key)
            return (
              <motion.div
                key={key}
                className={`relative flex items-center justify-center rounded-lg ${tileClass[tile]} ${
                  isPlayer ? 'shadow-glow' : ''
                }`}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                {tile === 'SPIKE' && renderSpikes(spikeOn || spikeActive)}
                {isExit && entityIcon('EXIT')}
                {isRune && entityIcon('RUNE')}
                {isEnemy && entityIcon('ENEMY')}
                {isPlayer && entityIcon('PLAYER')}
              </motion.div>
            )
          }),
        )}
      </div>
    </div>
  )
}

export default Board
