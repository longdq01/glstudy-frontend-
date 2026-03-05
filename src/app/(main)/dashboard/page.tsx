'use client'
import Link from 'next/link'
import Image from 'next/image'
import { BookOpen, Clock, Flame, Award, Calendar, CheckCircle2, Video, GraduationCap, FileText, Target } from 'lucide-react'
import { useAuthStore } from '@/stores/auth-store'
import AuthGuard from '@/components/auth/AuthGuard'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'

const statCards = [
  {
    label: 'Bài học đã hoàn thành',
    value: '23/45',
    sub: '51% hoàn thành',
    icon: BookOpen,
    iconBg: 'bg-blue-50',
    iconColor: 'text-blue-500',
  },
  {
    label: 'Thời gian học',
    value: '128 giờ',
    sub: 'Tháng này',
    icon: Clock,
    iconBg: 'bg-green-50',
    iconColor: 'text-green-500',
  },
  {
    label: 'Streak hiện tại',
    value: '7 ngày 🔥',
    sub: 'Tiếp tục phát huy!',
    icon: Flame,
    iconBg: 'bg-orange-50',
    iconColor: 'text-orange-500',
  },
  {
    label: 'Thành tích',
    value: '12 huy hiệu',
    sub: 'Đã đạt được',
    icon: Award,
    iconBg: 'bg-purple-50',
    iconColor: 'text-purple-500',
  },
]

const recentLessons = [
  {
    title: 'Daily Conversation - At the Restaurant',
    category: 'Shadowing',
    duration: '15 phút',
    progress: 75,
    img: 'https://picsum.photos/seed/restaurant/320/180',
    href: '/shadowing/1',
  },
  {
    title: 'Business English Vocabulary',
    category: 'Từ vựng',
    duration: '20 phút',
    progress: 100,
    img: 'https://picsum.photos/seed/business/320/180',
    href: '/shadowing/2',
  },
  {
    title: 'Present Perfect Tense',
    category: 'Ngữ pháp',
    duration: '25 phút',
    progress: 50,
    img: 'https://picsum.photos/seed/grammar/320/180',
    href: '/shadowing/3',
  },
]

const courses = [
  {
    name: 'Shadowing Master',
    desc: 'Luyện phát âm và nghe hiểu với 100+ video thực tế',
    done: 23,
    total: 50,
    pct: 46,
    href: '/shadowing',
    icon: Video,
    iconBg: 'bg-blue-500',
  },
  {
    name: 'Vocabulary Builder',
    desc: 'Học 3000+ từ vựng thông dụng qua video',
    done: 15,
    total: 75,
    pct: 20,
    href: '/shadowing',
    icon: BookOpen,
    iconBg: 'bg-green-500',
  },
  {
    name: 'Grammar Complete',
    desc: 'Hệ thống ngữ pháp đầy đủ từ cơ bản đến nâng cao',
    done: 10,
    total: 60,
    pct: 17,
    href: '/shadowing',
    icon: GraduationCap,
    iconBg: 'bg-purple-500',
  },
  {
    name: 'Test Preparation',
    desc: 'Luyện thi TOEIC, IELTS, TOEFL',
    done: 5,
    total: 40,
    pct: 13,
    href: '/shadowing',
    icon: FileText,
    iconBg: 'bg-orange-500',
  },
]

const upcomingTests = [
  { name: 'TOEIC Reading Practice Test', date: '28/02/2026', questions: '100 câu' },
  { name: 'IELTS Speaking Mock Test', date: '02/03/2026', questions: '12 câu' },
  { name: 'Grammar Level 2 Test', date: '05/03/2026', questions: '50 câu' },
]

const achievements = [
  { icon: '🔥', label: '7 Ngày Streak' },
  { icon: '⭐', label: 'Hoàn thành 20 bài' },
  { icon: '🎯', label: 'Chuyên gia Shadowing' },
  { icon: '⏰', label: '100 giờ học' },
]

const dailyGoals = [
  { label: 'Thời gian học', value: '25/30 phút', pct: 83 },
  { label: 'Bài học hoàn thành', value: '2/3 bài', pct: 67 },
  { label: 'Từ vựng mới', value: '8/10 từ', pct: 80 },
]

export default function DashboardPage() {
  const { user } = useAuthStore()
  const firstName = user?.displayName?.split(' ').slice(-1)[0] ?? 'bạn'

  return (
    <AuthGuard>
      <div className="space-y-6">
        {/* Welcome */}
        <div className="rounded-2xl bg-gradient-to-r from-primary to-primary-dark px-8 py-8">
          <h1 className="text-2xl font-bold text-white">
            Chào mừng trở lại, {user?.displayName ?? 'bạn'}! 👋
          </h1>
          <p className="mt-2 text-base text-white/75">
            Hãy tiếp tục hành trình học tiếng Anh của bạn
          </p>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statCards.map((s, i) => (
            <Card key={i}>
              <CardContent className="pt-5">
                <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${s.iconBg}`}>
                  <s.icon className={`h-5 w-5 ${s.iconColor}`} />
                </div>
                <p className="text-xl font-bold text-text-heading">{s.value}</p>
                <p className="text-xs text-text-body mt-0.5">{s.label}</p>
                <p className="text-xs text-text-muted mt-1">{s.sub}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Left col: recent lessons + courses */}
          <div className="lg:col-span-2 space-y-6">
            {/* Recent lessons */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Các bài học gần đây của bạn</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {recentLessons.map((lesson, i) => (
                  <Link key={i} href={lesson.href} className="flex items-center gap-4 rounded-xl border border-black/10 p-3 hover:bg-gray-50 transition-colors">
                    <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg">
                      <Image src={lesson.img} alt={lesson.title} fill className="object-cover" unoptimized />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-text-heading line-clamp-1">{lesson.title}</p>
                      <div className="mt-1 flex items-center gap-2 text-xs text-text-body">
                        <Badge variant="default">{lesson.category}</Badge>
                        <span>{lesson.duration}</span>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <Progress value={lesson.progress} className="h-1.5 flex-1" />
                        <span className="text-xs text-text-muted">{lesson.progress}% hoàn thành</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>

            {/* Courses */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Khóa học của bạn</CardTitle>
                <CardDescription>Tiến độ học tập của các khóa học</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {courses.map((c, i) => (
                    <Link key={i} href={c.href} className="flex flex-col rounded-xl border border-black/10 p-4 hover:bg-gray-50 transition-colors">
                      <div className="mb-3 flex items-center gap-3">
                        <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${c.iconBg}`}>
                          <c.icon className="h-5 w-5 text-white" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-text-heading truncate">{c.name}</p>
                          <p className="text-xs text-text-muted line-clamp-1">{c.desc}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mb-1.5 text-xs text-text-body">
                        <span>{c.done}/{c.total} bài</span>
                        <span className="font-semibold text-text-heading">{c.pct}%</span>
                      </div>
                      <Progress value={c.pct} className="h-1.5" />
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right col: tests + achievements + daily goals */}
          <div className="space-y-6">
            {/* Upcoming tests */}
            <Card>
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Target className="h-4 w-4 text-text-muted" />
                  Bài thi sắp tới
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {upcomingTests.map((t, i) => (
                  <div key={i} className="rounded-xl border border-black/10 p-4">
                    <p className="text-sm font-bold text-text-heading mb-1">{t.name}</p>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-text-muted">{t.date}</span>
                      <span className="rounded-md border border-black/10 px-2 py-0.5 text-xs text-text-body">{t.questions}</span>
                    </div>
                    <Button size="sm" className="h-9 w-full text-sm">
                      Tham gia
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-3">
                <CardTitle className="text-base">Thành tích</CardTitle>
                <Button variant="ghost" size="sm" className="text-xs text-primary h-auto p-0">
                  Xem tất cả
                </Button>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {achievements.map((a, i) => (
                    <div key={i} className="flex flex-col items-center gap-1 rounded-xl border border-black/10 bg-gray-50 py-3">
                      <span className="text-2xl">{a.icon}</span>
                      <span className="text-center text-xs font-medium text-text-heading">{a.label}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Daily goals */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Mục tiêu hôm nay</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {dailyGoals.map((g, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-medium text-text-heading">
                        <CheckCircle2 className={`h-3.5 w-3.5 ${g.pct >= 100 ? 'text-green-500' : 'text-text-muted'}`} />
                        {g.label}
                      </div>
                      <span className="text-xs text-text-body">{g.value}</span>
                    </div>
                    <Progress value={g.pct} className="h-1.5" />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
