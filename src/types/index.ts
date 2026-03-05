export interface User {
  id: string
  email: string
  displayName: string
  avatarUrl?: string
  role: 'LEARNER' | 'ADMIN'
  createdAt: string
  stats?: UserStats
}

export interface UserStats {
  totalVideosWatched: number
  totalWatchTimeSeconds: number
  currentStreakDays: number
  longestStreakDays: number
}

export interface Video {
  id: string
  title: string
  description: string
  thumbnailUrl: string
  youtubeVideoId: string
  embedUrl: string
  difficultyLevel: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'
  category: string
  durationSeconds: number
  createdAt: string
}

export interface VideoDetail extends Video {
  subtitles: {
    en: Subtitle[]
    vi: Subtitle[]
  }
  watchProgress?: WatchProgress | null
}

export interface Subtitle {
  seq: number
  start: number
  end: number
  text: string
}

export interface WatchProgress {
  lastPosition: number
  completed: boolean
  watchDurationSeconds: number
}

export interface Pagination {
  page: number
  size: number
  totalElements: number
  totalPages: number
  hasNext: boolean
}

export interface ApiResponse<T> {
  success: boolean
  data: T | null
  error: { code: string; message: string } | null
  timestamp: string
}

export interface PagedResponse<T> {
  content: T[]
  pagination: Pagination
}
