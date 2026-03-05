'use client'
import { useEffect, useState, useRef, useCallback } from 'react'
import { useParams, useRouter } from 'next/navigation'
import {
  ArrowLeft,
  Clock,
  Tag,
  Languages,
  ChevronDown,
} from 'lucide-react'
import AuthGuard from '@/components/auth/AuthGuard'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { useVideoStore } from '@/stores/video-store'
import apiClient from '@/lib/api-client'
import { VideoDetail, Subtitle } from '@/types'
import { cn, formatDuration } from '@/lib/utils'

const difficultyConfig = {
  BEGINNER: { label: 'Cơ bản', variant: 'beginner' as const },
  INTERMEDIATE: { label: 'Trung cấp', variant: 'intermediate' as const },
  ADVANCED: { label: 'Nâng cao', variant: 'advanced' as const },
}

const subtitleModes = [
  { value: 'both' as const, label: 'EN + VI' },
  { value: 'en' as const, label: 'Tiếng Anh' },
  { value: 'vi' as const, label: 'Tiếng Việt' },
  { value: 'off' as const, label: 'Tắt' },
]

function SubtitleLine({
  subtitle,
  isActive,
  onClick,
}: {
  subtitle: Subtitle
  isActive: boolean
  onClick: () => void
}) {
  const ref = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (isActive && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [isActive])

  return (
    <button
      ref={ref}
      onClick={onClick}
      className={cn(
        'w-full rounded-lg px-3 py-2 text-left text-sm transition-colors',
        isActive
          ? 'bg-primary/10 text-primary font-medium'
          : 'hover:bg-gray-50 text-text-body'
      )}
    >
      <span className="mr-2 text-xs text-text-muted">
        {formatDuration(Math.floor(subtitle.start))}
      </span>
      {subtitle.text}
    </button>
  )
}

export default function VideoDetailPage() {
  const params = useParams()
  const router = useRouter()
  const videoId = params.id as string

  const [video, setVideo] = useState<VideoDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [currentSubtitleIndex, setCurrentSubtitleIndex] = useState(-1)
  const [showSubtitleMenu, setShowSubtitleMenu] = useState(false)

  const { subtitleMode, setSubtitleMode, currentTime, setCurrentTime } = useVideoStore()
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const res = await apiClient.get(`/videos/${videoId}`)
        setVideo(res.data.data)
      } catch {
        setError('Không tìm thấy video')
      } finally {
        setLoading(false)
      }
    }
    fetchVideo()
  }, [videoId])

  // Track active subtitle based on currentTime
  useEffect(() => {
    if (!video) return
    const subtitles = video.subtitles.en
    const idx = subtitles.findIndex(
      (s) => currentTime >= s.start && currentTime <= s.end
    )
    setCurrentSubtitleIndex(idx)
  }, [currentTime, video])

  // Save progress every 10 seconds
  const saveProgress = useCallback(async () => {
    if (!video) return
    try {
      await apiClient.post(`/videos/${videoId}/progress`, {
        lastPosition: Math.floor(currentTime),
        watchDurationSeconds: Math.floor(currentTime),
        completed: video.durationSeconds > 0 && currentTime / video.durationSeconds > 0.9,
      })
    } catch {
      // silent
    }
  }, [video, videoId, currentTime])

  useEffect(() => {
    const interval = setInterval(saveProgress, 10000)
    return () => clearInterval(interval)
  }, [saveProgress])

  if (loading) {
    return (
      <AuthGuard>
        <div className="flex items-center justify-center py-24">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      </AuthGuard>
    )
  }

  if (error || !video) {
    return (
      <AuthGuard>
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <p className="mb-4 text-lg font-medium text-text-heading">{error || 'Video không tìm thấy'}</p>
          <Button onClick={() => router.push('/videos')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Quay lại danh sách
          </Button>
        </div>
      </AuthGuard>
    )
  }

  const difficulty = difficultyConfig[video.difficultyLevel]
  const activeSubtitleEn = currentSubtitleIndex >= 0 ? video.subtitles.en[currentSubtitleIndex] : null
  const activeSubtitleVi =
    currentSubtitleIndex >= 0 && video.subtitles.vi.length > currentSubtitleIndex
      ? video.subtitles.vi[currentSubtitleIndex]
      : null

  return (
    <AuthGuard>
      <div className="space-y-6">
        {/* Back button */}
        <Button variant="ghost" size="sm" onClick={() => router.push('/videos')} className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Quay lại
        </Button>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          {/* Main content */}
          <div className="space-y-4 xl:col-span-2">
            {/* Video player */}
            <div className="overflow-hidden rounded-[14px] border border-black/10 bg-black shadow-sm">
              <div className="relative aspect-video w-full">
                <iframe
                  ref={iframeRef}
                  src={`https://www.youtube.com/embed/${video.youtubeVideoId}?enablejsapi=1&rel=0&modestbranding=1`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>

              {/* Subtitle display */}
              {subtitleMode !== 'off' && (activeSubtitleEn || activeSubtitleVi) && (
                <div className="bg-black/90 px-4 py-3 text-center">
                  {(subtitleMode === 'en' || subtitleMode === 'both') && activeSubtitleEn && (
                    <p className="text-base font-medium text-white">{activeSubtitleEn.text}</p>
                  )}
                  {(subtitleMode === 'vi' || subtitleMode === 'both') && activeSubtitleVi && (
                    <p className={cn('text-sm text-blue-300', subtitleMode === 'both' && 'mt-1')}>
                      {activeSubtitleVi.text}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Video info */}
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-wrap items-start gap-3 mb-4">
                  <Badge variant={difficulty.variant}>{difficulty.label}</Badge>
                  <div className="flex items-center gap-1 text-sm text-text-muted">
                    <Clock className="h-3.5 w-3.5" />
                    {formatDuration(video.durationSeconds)}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-text-muted">
                    <Tag className="h-3.5 w-3.5" />
                    {video.category}
                  </div>
                </div>

                <h1 className="mb-3 text-xl font-bold text-text-heading">{video.title}</h1>
                <p className="text-sm leading-relaxed text-text-body">{video.description}</p>

                <Separator className="my-4" />

                {/* Subtitle mode selector */}
                <div className="flex items-center gap-3">
                  <Languages className="h-4 w-4 text-text-muted shrink-0" />
                  <span className="text-sm font-medium text-text-heading">Phụ đề:</span>
                  <div className="relative">
                    <button
                      onClick={() => setShowSubtitleMenu((v) => !v)}
                      className="flex items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-1.5 text-sm font-medium text-text-heading hover:bg-gray-50 transition-colors"
                    >
                      {subtitleModes.find((m) => m.value === subtitleMode)?.label}
                      <ChevronDown className="h-3.5 w-3.5" />
                    </button>
                    {showSubtitleMenu && (
                      <div className="absolute top-full left-0 mt-1 z-10 min-w-[120px] rounded-[14px] border border-black/10 bg-white py-1 shadow-md">
                        {subtitleModes.map((mode) => (
                          <button
                            key={mode.value}
                            onClick={() => {
                              setSubtitleMode(mode.value)
                              setShowSubtitleMenu(false)
                            }}
                            className={cn(
                              'w-full px-3 py-2 text-left text-sm transition-colors hover:bg-gray-50',
                              subtitleMode === mode.value
                                ? 'font-medium text-primary'
                                : 'text-text-body'
                            )}
                          >
                            {mode.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Subtitles */}
          <div>
            <Card className="sticky top-24">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Phụ đề tiếng Anh</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="max-h-[500px] overflow-y-auto px-3 pb-3">
                  {video.subtitles.en.length === 0 ? (
                    <p className="py-8 text-center text-sm text-text-muted">
                      Chưa có phụ đề cho video này
                    </p>
                  ) : (
                    <div className="space-y-0.5">
                      {video.subtitles.en.map((subtitle, idx) => (
                        <SubtitleLine
                          key={subtitle.seq}
                          subtitle={subtitle}
                          isActive={currentSubtitleIndex === idx}
                          onClick={() => setCurrentTime(subtitle.start)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
