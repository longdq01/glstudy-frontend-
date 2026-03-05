'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowLeft, Clock, CheckCircle2, Lock, ChevronLeft, ChevronRight,
  Filter, Briefcase, Plane, ShoppingBag, Star, TrendingUp, Building2,
  Activity, Utensils, BookOpen,
} from 'lucide-react'
import AuthGuard from '@/components/auth/AuthGuard'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

const ITEMS_PER_PAGE = 4

const lessons = [
  {
    id: 1,
    title: 'At the Restaurant - Ordering Food',
    subtitle: 'Học cách gọi món và giao tiếp tại nhà hàng',
    duration: '8:30',
    level: 'Beginner',
    category: 'daily',
    done: true,
    img: 'https://picsum.photos/seed/restaurant/400/220',
  },
  {
    id: 2,
    title: 'At the Hotel - Check In & Out',
    subtitle: 'Các mẫu câu thông dụng khi nhận và trả phòng khách sạn',
    duration: '10:15',
    level: 'Beginner',
    category: 'hotel',
    done: false,
    img: 'https://picsum.photos/seed/hotel/400/220',
  },
  {
    id: 3,
    title: 'Shopping at the Mall',
    subtitle: 'Giao tiếp khi đi mua sắm và trả giá',
    duration: '9:45',
    level: 'Beginner',
    category: 'shopping',
    done: false,
    img: 'https://picsum.photos/seed/shopping/400/220',
  },
  {
    id: 4,
    title: 'Business Meeting - Making Proposals',
    subtitle: 'Cách trình bày và đề xuất trong buổi họp kinh doanh',
    duration: '12:30',
    level: 'Intermediate',
    category: 'business',
    done: false,
    img: 'https://picsum.photos/seed/meeting/400/220',
  },
  {
    id: 5,
    title: 'At the Doctor - Medical Consultation',
    subtitle: 'Mô tả triệu chứng và trao đổi với bác sĩ',
    duration: '11:00',
    level: 'Intermediate',
    category: 'medical',
    done: false,
    img: 'https://picsum.photos/seed/doctor/400/220',
    locked: true,
  },
  {
    id: 6,
    title: 'Travel - Booking a Flight',
    subtitle: 'Đặt vé máy bay và trao đổi với nhân viên hàng không',
    duration: '13:20',
    level: 'Intermediate',
    category: 'travel',
    done: false,
    img: 'https://picsum.photos/seed/flight/400/220',
    locked: true,
  },
  {
    id: 7,
    title: 'Business Negotiation',
    subtitle: 'Kỹ năng thương lượng trong môi trường kinh doanh',
    duration: '15:00',
    level: 'Advanced',
    category: 'business',
    done: false,
    img: 'https://picsum.photos/seed/negotiation/400/220',
    locked: true,
  },
  {
    id: 8,
    title: 'Academic Discussion - Debate',
    subtitle: 'Tranh luận và bảo vệ quan điểm bằng tiếng Anh học thuật',
    duration: '18:45',
    level: 'Advanced',
    category: 'daily',
    done: false,
    img: 'https://picsum.photos/seed/debate/400/220',
    locked: true,
  },
]

const contentCategories = [
  { key: 'all', label: 'Tất cả', icon: Filter },
  { key: 'daily', label: 'Cuộc sống hàng ngày', icon: Utensils },
  { key: 'business', label: 'Kinh doanh', icon: Briefcase },
  { key: 'travel', label: 'Du lịch', icon: Plane },
  { key: 'shopping', label: 'Mua sắm', icon: ShoppingBag },
  { key: 'medical', label: 'Y tế', icon: Activity },
  { key: 'hotel', label: 'Khách sạn', icon: Building2 },
]

const difficultyFilters = [
  { key: 'all', label: 'Tất cả', icon: Filter },
  { key: 'Beginner', label: 'Cơ bản', icon: Star },
  { key: 'Intermediate', label: 'Trung cấp', icon: BookOpen },
  { key: 'Advanced', label: 'Nâng cao', icon: TrendingUp },
]

const levelVariant: Record<string, 'beginner' | 'intermediate' | 'advanced'> = {
  Beginner: 'beginner',
  Intermediate: 'intermediate',
  Advanced: 'advanced',
}

const completedCount = lessons.filter((l) => l.done).length

export default function ShadowingPage() {
  const [contentFilter, setContentFilter] = useState('all')
  const [levelFilter, setLevelFilter] = useState('all')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    return lessons.filter((l) => {
      const matchContent = contentFilter === 'all' || l.category === contentFilter
      const matchLevel = levelFilter === 'all' || l.level === levelFilter
      return matchContent && matchLevel
    })
  }, [contentFilter, levelFilter])

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  const changeContentFilter = (key: string) => { setContentFilter(key); setPage(1) }
  const changeLevelFilter = (key: string) => { setLevelFilter(key); setPage(1) }

  return (
    <AuthGuard>
      <div className="space-y-6">
        {/* Back button */}
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 rounded-lg border border-black/10 px-3 py-2 text-sm text-text-body hover:bg-gray-100 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại
        </Link>

        {/* Progress bar */}
        <div className="rounded-2xl border border-black/10 bg-white p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-text-heading">Tiến độ khóa học</span>
            <span className="text-sm font-semibold text-text-body">{Math.round((completedCount / lessons.length) * 100)}%</span>
          </div>
          <Progress value={(completedCount / lessons.length) * 100} className="h-2.5" />
          <p className="mt-2 text-xs text-text-muted">{completedCount}/{lessons.length} bài học đã hoàn thành</p>
        </div>

        {/* Filters */}
        <div className="space-y-4">
          {/* Content filter */}
          <div>
            <p className="mb-2 text-sm font-semibold text-text-heading">Phân loại theo nội dung</p>
            <div className="flex flex-wrap gap-2">
              {contentCategories.map((cat) => {
                const count = cat.key === 'all' ? lessons.length : lessons.filter((l) => l.category === cat.key).length
                const isActive = contentFilter === cat.key
                return (
                  <button
                    key={cat.key}
                    onClick={() => changeContentFilter(cat.key)}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-btn-dark text-white'
                        : 'border border-black/10 bg-white text-text-body hover:bg-gray-50'
                    }`}
                  >
                    <cat.icon className="h-3.5 w-3.5" />
                    {cat.label}
                    <span className={`text-xs ${isActive ? 'text-white/70' : 'text-text-muted'}`}>{count}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Difficulty filter */}
          <div>
            <p className="mb-2 text-sm font-semibold text-text-heading">Phân loại theo mức độ khó</p>
            <div className="flex flex-wrap gap-2">
              {difficultyFilters.map((df) => {
                const count = df.key === 'all' ? lessons.length : lessons.filter((l) => l.level === df.key).length
                const isActive = levelFilter === df.key
                return (
                  <button
                    key={df.key}
                    onClick={() => changeLevelFilter(df.key)}
                    className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-btn-dark text-white'
                        : 'border border-black/10 bg-white text-text-body hover:bg-gray-50'
                    }`}
                  >
                    <df.icon className="h-3.5 w-3.5" />
                    {df.label}
                    <span className={`text-xs ${isActive ? 'text-white/70' : 'text-text-muted'}`}>{count}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Result label */}
          <p className="text-sm font-semibold text-text-heading">
            {contentFilter === 'all' && levelFilter === 'all'
              ? `Tất cả bài học (${filtered.length})`
              : `Kết quả lọc (${filtered.length})`}
          </p>
        </div>

        {/* Lesson grid */}
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-black/10 bg-white py-16 text-center">
            <p className="text-sm text-text-muted">Không có bài học nào phù hợp</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {paginated.map((lesson) => (
              <div key={lesson.id} className="group relative">
                {lesson.locked ? (
                  <div className="flex flex-col rounded-2xl border border-black/10 bg-white overflow-hidden opacity-60">
                    <div className="relative h-44 w-full">
                      <Image src={lesson.img} alt={lesson.title} fill className="object-cover" unoptimized />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                        <Lock className="h-8 w-8 text-white" />
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={levelVariant[lesson.level]}>{lesson.level}</Badge>
                        <span className="flex items-center gap-1 text-xs text-text-muted">
                          <Clock className="h-3 w-3" />{lesson.duration}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-text-heading line-clamp-2">{lesson.title}</p>
                      <p className="mt-1 text-xs text-text-muted line-clamp-2">{lesson.subtitle}</p>
                    </div>
                  </div>
                ) : (
                  <Link href={`/shadowing/${lesson.id}`} className="flex flex-col rounded-2xl border border-black/10 bg-white overflow-hidden hover:shadow-md transition-shadow">
                    <div className="relative h-44 w-full">
                      <Image src={lesson.img} alt={lesson.title} fill className="object-cover" unoptimized />
                      {lesson.done && (
                        <div className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-green-500">
                          <CheckCircle2 className="h-4 w-4 text-white" />
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant={levelVariant[lesson.level]}>{lesson.level}</Badge>
                        <span className="flex items-center gap-1 text-xs text-text-muted">
                          <Clock className="h-3 w-3" />{lesson.duration}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-text-heading line-clamp-2">{lesson.title}</p>
                      <p className="mt-1 text-xs text-text-muted line-clamp-2">{lesson.subtitle}</p>
                    </div>
                  </Link>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-text-muted">
            Trang {page} / {Math.max(1, totalPages)} · {filtered.length} bài học
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {Array.from({ length: Math.max(1, totalPages) }, (_, i) => i + 1).map((p) => (
              <Button
                key={p}
                variant={p === page ? 'default' : 'outline'}
                size="icon"
                onClick={() => setPage(p)}
                className="min-w-9"
              >
                {p}
              </Button>
            ))}
            <Button
              variant="outline"
              size="icon"
              onClick={() => setPage((p) => Math.min(Math.max(1, totalPages), p + 1))}
              disabled={page === Math.max(1, totalPages)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
