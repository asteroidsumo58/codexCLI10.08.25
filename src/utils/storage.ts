import { LOCAL_STORAGE_KEYS, type PersistedSettings } from '../lib/types'

const safeParse = <T>(value: string | null, fallback: T): T => {
  if (!value) return fallback
  try {
    return JSON.parse(value) as T
  } catch (error) {
    console.warn('Failed to parse storage value', error)
    return fallback
  }
}

export const loadBestScore = (): number =>
  Number(localStorage.getItem(LOCAL_STORAGE_KEYS.BEST_SCORE) ?? '0') || 0

export const persistBestScore = (score: number): void => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.BEST_SCORE, String(score))
}

export const loadBestLevel = (): number =>
  Number(localStorage.getItem(LOCAL_STORAGE_KEYS.BEST_LEVEL) ?? '1') || 1

export const persistBestLevel = (level: number): void => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.BEST_LEVEL, String(level))
}

export const loadSettings = (): PersistedSettings =>
  safeParse<PersistedSettings>(
    localStorage.getItem(LOCAL_STORAGE_KEYS.SETTINGS),
    { difficulty: 'NORMAL', audioOn: false },
  )

export const persistSettings = (settings: PersistedSettings): void => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.SETTINGS, JSON.stringify(settings))
}

export const loadAudioSetting = (): boolean =>
  localStorage.getItem(LOCAL_STORAGE_KEYS.AUDIO) === 'true'

export const persistAudioSetting = (audioOn: boolean): void => {
  localStorage.setItem(LOCAL_STORAGE_KEYS.AUDIO, String(audioOn))
}

