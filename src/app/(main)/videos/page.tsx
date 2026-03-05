'use client'
import { useEffect, useState, useCallback } from 'react'
import { Search, ChevronLeft, ChevronRight } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import VideoGrid from '@/components/video/VideoGrid'
import AuthGuard from '@/components/auth/AuthGuard'
import apiClient from '@/lib/api-client'
import { Video, Pagination } from '@/types'
import { cn } from '@/lib/utils'

const categories = [
  'Tất cả',
  'News',
  'Podcast',
  'Documentary',
  'Movie',
  'Education',
  'Business',
  'Science',
]

const difficulties = ['Tất cả', 'BEGINNER', 'INTERMEDIATE', 'ADVANCED']
const difficultyLabels: Record<string, string> = {
  'Tất cả': 'Tất cả',
  BEGINNER: 'Cơ bản',
  INTERMEDIATE: 'Trung cấp',
  ADVANCED: 'Nâng cao',
}

export default function VideosPage() {
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Tất cả')
  const [selectedDifficulty, setSelectedDifficulty] = useState('Tất cả')
  const [pagination, setPagination] = useState<Pagination | null>(null)
  const [currentPage, setCurrentPage] = useState(0)

  const fetchVideos = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        page: String(currentPage),
        size: '12',
      })
      if (search) params.set('search', search)
      if (selectedCategory !== 'Tất cả') params.set('category', selectedCategory)
      if (selectedDifficulty !== 'Tất cả') params.set('difficulty', selectedDifficulty)

      const res = await apiClient.get(`/videos?${params}`)
      setVideos(res.data.data?.content || [])
      setPagination(res.data.data?.pagination || null)
    } catch {
      setVideos([])
    } finally {
      setLoading(false)
    }
  }, [currentPage, search, selectedCategory, selectedDifficulty])

  useEffect(() => {
    fetchVideos()
  }, [fetchVideos])

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(0)
  }, [search, selectedCategory, selectedDifficulty])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value)
  }

  return (
    <AuthGuard>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-text-heading">Thư viện Video</h1>
            <p className="mt-1 text-sm text-text-body">
              Khám phá hàng nghìn video học tiếng Anh chất lượng cao
            </p>
          </div>
          {/* Search */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <Input
              placeholder="Tìm kiếm video..."
              value={search}
              onChange={handleSearchChange}
              className="pl-9"
            />
          </div>
        </div>

        {/* Category filters */}
        <div>
          <div className="mb-3 text-xs font-medium uppercase tracking-wider text-text-muted">
            Danh mục
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                  selectedCategory === cat
                    ? 'bg-[#030213] text-white'
                    : 'border border-black/15 bg-white text-text-body hover:bg-gray-50'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty filters */}
        <div>
          <div className="mb-3 text-xs font-medium uppercase tracking-wider text-text-muted">
            Trình độ
          </div>
          <div className="flex flex-wrap gap-2">
            {difficulties.map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={cn(
                  'rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                  selectedDifficulty === diff
                    ? 'bg-primary text-white'
                    : 'border border-black/15 bg-white text-text-body hover:bg-gray-50'
                )}
              >
                {difficultyLabels[diff]}
              </button>
            ))}
          </div>
        </div>

        {/* Results info */}
        {pagination && !loading && (
          <p className="text-sm text-text-muted">
            Tìm thấy <span className="font-medium text-text-heading">{pagination.totalElements}</span> video
          </p>
        )}

        {/* Video grid */}
        <VideoGrid videos={videos} loading={loading} />

        {/* Pagination */}
        {pagination && pagination.totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
              disabled={currentPage === 0}
              className="gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              Trước
            </Button>

            <div className="flex items-center gap-1">
              {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                const page = Math.max(
                  0,
                  Math.min(pagination.totalPages - 5, currentPage - 2)
                ) + i
                return (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={cn(
                      'flex h-8 w-8 items-center justify-center rounded-lg text-sm font-medium transition-colors',
                      currentPage === page
                        ? 'bg-primary text-white'
                        : 'hover:bg-gray-100 text-text-body'
                    )}
                  >
                    {page + 1}
                  </button>
                )
              })}
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage((p) => Math.min(pagination.totalPages - 1, p + 1))}
              disabled={!pagination.hasNext}
              className="gap-1"
            >
              Sau
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
    </AuthGuard>
  )
}
