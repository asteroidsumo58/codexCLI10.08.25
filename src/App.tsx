import { useEffect, useReducer } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gameReducer, hydrateState } from './state/gameReducer'
import Header from './components/Header'
import Board from './components/Board'
import HUD from './components/HUD'
import EchoQueue from './components/EchoQueue'
import Controls from './components/Controls'
import HelpModal from './components/HelpModal'
import SettingsModal from './components/SettingsModal'
import WinModal from './components/WinModal'
import GameOverModal from './components/GameOverModal'
import { useKeyboard } from './hooks/useKeyboard'

function App() {
  const [state, dispatch] = useReducer(gameReducer, undefined, hydrateState)

  useKeyboard({ dispatch })

  useEffect(() => {
    if (state.status === 'WON' || state.status === 'LOST') {
      const scoreAudio = state.audioOn ? new Audio('/sounds/portal.mp3') : null
      scoreAudio?.play().catch(() => null)
    }
  }, [state.status, state.audioOn])

  return (
    <div className="min-h-screen w-full bg-night text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-6 px-4 py-6">
        <Header state={state} dispatch={dispatch} />
        <div className="flex flex-1 flex-col gap-6 lg:flex-row">
          <HUD state={state} />
          <main className="flex flex-1 flex-col items-center gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={`board-${state.level}-${state.turn}`}
                className="w-full max-w-lg"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                <Board state={state} dispatch={dispatch} />
              </motion.div>
            </AnimatePresence>
            <EchoQueue echoes={state.echoes} lastAction={state.lastAction} />
            <Controls state={state} dispatch={dispatch} />
          </main>
        </div>
        <footer className="flex flex-col gap-2 text-sm text-slate-400">
          <span>Controls: Arrow/WASD • Space Wait • E Echo Break • U Undo • R Restart • Enter Confirm</span>
          <span>Mouse/touch ready: use on-screen buttons and HUD actions</span>
        </footer>
      </div>
      <HelpModal open={state.modals.help} dispatch={dispatch} />
      <SettingsModal state={state} open={state.modals.settings} dispatch={dispatch} />
      <WinModal state={state} open={state.modals.win} dispatch={dispatch} />
      <GameOverModal state={state} open={state.modals.gameOver} dispatch={dispatch} />
    </div>
  )
}

export default App
