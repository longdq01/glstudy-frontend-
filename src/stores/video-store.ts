import { create } from 'zustand'

type SubtitleMode = 'en' | 'vi' | 'both' | 'off'

interface VideoState {
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  subtitleMode: SubtitleMode
  setPlaying: (v: boolean) => void
  setCurrentTime: (t: number) => void
  setDuration: (d: number) => void
  setVolume: (v: number) => void
  setSubtitleMode: (m: SubtitleMode) => void
}

export const useVideoStore = create<VideoState>((set) => ({
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 1,
  subtitleMode: 'both',
  setPlaying: (isPlaying) => set({ isPlaying }),
  setCurrentTime: (currentTime) => set({ currentTime }),
  setDuration: (duration) => set({ duration }),
  setVolume: (volume) => set({ volume }),
  setSubtitleMode: (subtitleMode) => set({ subtitleMode }),
}))
