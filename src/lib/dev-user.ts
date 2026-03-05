import { User } from '@/types'

export const DEV_USER: User = {
  id: 'dev-user-1',
  email: 'nguyen.van.a@gmail.com',
  displayName: 'Nguyễn Văn A',
  avatarUrl: 'https://picsum.photos/seed/user-avatar/80/80',
  role: 'LEARNER',
  createdAt: '2024-09-01T00:00:00Z',
  stats: {
    totalVideosWatched: 23,
    totalWatchTimeSeconds: 460800, // 128 hours
    currentStreakDays: 7,
    longestStreakDays: 15,
  },
}
