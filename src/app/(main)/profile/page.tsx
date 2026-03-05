'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import {
  ArrowLeft,
  Camera,
  Pencil,
  Flame,
  Clock,
  BookOpen,
  Award,
  BarChart2,
  BookMarked,
  Shield,
  Settings,
  Calendar,
} from 'lucide-react'
import { useAuthStore } from '@/stores/auth-store'
import AuthGuard from '@/components/auth/AuthGuard'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import apiClient from '@/lib/api-client'
import { formatWatchTime } from '@/lib/utils'

const profileSchema = z.object({
  displayName: z.string().min(2, 'Tên phải có ít nhất 2 ký tự'),
  email: z.string().email('Email không hợp lệ'),
  phone: z.string().optional(),
  birthDate: z.string().optional(),
  address: z.string().optional(),
  learningGoal: z.string().optional(),
})

const passwordSchema = z
  .object({
    currentPassword: z.string().min(6, 'Mật khẩu phải có ít nhất 6 ký tự'),
    newPassword: z.string().min(6, 'Mật khẩu mới phải có ít nhất 6 ký tự'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: 'Mật khẩu xác nhận không khớp',
    path: ['confirmPassword'],
  })

type ProfileFormData = z.infer<typeof profileSchema>
type PasswordFormData = z.infer<typeof passwordSchema>

const statCards = [
  { icon: BookOpen, label: 'Bài học', value: '23', color: 'text-blue-500', bg: 'bg-blue-50' },
  { icon: Award, label: 'Thành tích', value: '12', color: 'text-purple-500', bg: 'bg-purple-50' },
  { icon: BookMarked, label: 'Từ vựng', value: '850', color: 'text-green-500', bg: 'bg-green-50' },
  { icon: BarChart2, label: 'Tiến độ', value: '51%', color: 'text-orange-500', bg: 'bg-orange-50' },
]

function PersonalInfoTab({ user }: { user: NonNullable<ReturnType<typeof useAuthStore>['user']> }) {
  const [isEditing, setIsEditing] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      displayName: user.displayName,
      email: user.email,
    },
  })

  const { setUser } = useAuthStore()

  const onSubmit = async (data: ProfileFormData) => {
    setError('')
    setSuccess('')
    try {
      const res = await apiClient.put('/users/me', data)
      if (res.data.success) {
        setUser(res.data.data)
        setSuccess('Cập nhật thông tin thành công!')
        setIsEditing(false)
      }
    } catch {
      setError('Cập nhật thất bại. Vui lòng thử lại.')
    }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle className="text-base">Thông tin cá nhân</CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditing((v) => !v)}
            className="gap-2"
          >
            <Pencil className="h-3.5 w-3.5" />
            {isEditing ? 'Hủy' : 'Chỉnh sửa'}
          </Button>
        </CardHeader>
        <CardContent>
          {success && (
            <div className="mb-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700 border border-green-200">
              {success}
            </div>
          )}
          {error && (
            <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 border border-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="displayName">Họ và tên</Label>
                <Input
                  id="displayName"
                  {...register('displayName')}
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-gray-50 cursor-default' : ''}
                />
                {errors.displayName && (
                  <p className="text-xs text-red-500">{errors.displayName.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  {...register('email')}
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-gray-50 cursor-default' : ''}
                />
                {errors.email && (
                  <p className="text-xs text-red-500">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="phone">Số điện thoại</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="0912 345 678"
                  {...register('phone')}
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-gray-50 cursor-default' : ''}
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="birthDate">Ngày sinh</Label>
                <Input
                  id="birthDate"
                  type="date"
                  {...register('birthDate')}
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-gray-50 cursor-default' : ''}
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="address">Địa chỉ</Label>
                <Input
                  id="address"
                  placeholder="Hà Nội, Việt Nam"
                  {...register('address')}
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-gray-50 cursor-default' : ''}
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="learningGoal">Mục tiêu học tập</Label>
                <Input
                  id="learningGoal"
                  placeholder="Ví dụ: Đạt IELTS 7.0 trong 6 tháng"
                  {...register('learningGoal')}
                  disabled={!isEditing}
                  className={!isEditing ? 'bg-gray-50 cursor-default' : ''}
                />
              </div>
            </div>

            {isEditing && (
              <div className="mt-6 flex gap-3">
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? 'Đang lưu...' : 'Lưu thay đổi'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsEditing(false)}
                >
                  Hủy
                </Button>
              </div>
            )}
          </form>
        </CardContent>
      </Card>

      {/* Password change */}
      <PasswordCard />
    </div>
  )
}

function PasswordCard() {
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PasswordFormData>({
    resolver: zodResolver(passwordSchema),
  })

  const onSubmit = async (data: PasswordFormData) => {
    setError('')
    setSuccess('')
    try {
      const res = await apiClient.put('/users/me/password', {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      })
      if (res.data.success) {
        setSuccess('Đổi mật khẩu thành công!')
        reset()
      } else {
        setError(res.data.error?.message || 'Đổi mật khẩu thất bại')
      }
    } catch {
      setError('Đổi mật khẩu thất bại. Vui lòng thử lại.')
    }
  }

  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
            <Shield className="h-4 w-4 text-primary" />
          </div>
          <CardTitle className="text-base">Đổi mật khẩu</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        {success && (
          <div className="mb-4 rounded-lg bg-green-50 px-4 py-3 text-sm text-green-700 border border-green-200">
            {success}
          </div>
        )}
        {error && (
          <div className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 border border-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="currentPassword">Mật khẩu hiện tại</Label>
            <Input id="currentPassword" type="password" {...register('currentPassword')} />
            {errors.currentPassword && (
              <p className="text-xs text-red-500">{errors.currentPassword.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="newPassword">Mật khẩu mới</Label>
              <Input id="newPassword" type="password" {...register('newPassword')} />
              {errors.newPassword && (
                <p className="text-xs text-red-500">{errors.newPassword.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="confirmPassword">Xác nhận mật khẩu mới</Label>
              <Input id="confirmPassword" type="password" {...register('confirmPassword')} />
              {errors.confirmPassword && (
                <p className="text-xs text-red-500">{errors.confirmPassword.message}</p>
              )}
            </div>
          </div>

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Đang lưu...' : 'Cập nhật mật khẩu'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}

const historyItems = [
  { name: 'Shadowing Master', date: '02/03/2026', lessons: 3, minutes: 45 },
  { name: 'Vocabulary Builder', date: '01/03/2026', lessons: 5, minutes: 75 },
  { name: 'Grammar', date: '28/02/2026', lessons: 2, minutes: 30 },
  { name: 'Test Practice', date: '27/02/2026', lessons: 4, minutes: 60 },
  { name: 'Shadowing Master', date: '26/02/2026', lessons: 3, minutes: 45 },
]

function HistoryTab() {
  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-base">Lịch sử học tập</CardTitle>
        <p className="text-sm text-text-muted">Theo dõi quá trình học tập của bạn</p>
      </CardHeader>
      <CardContent className="space-y-3">
        {historyItems.map((item, i) => (
          <div key={i} className="flex items-center justify-between rounded-xl border border-black/10 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100">
                <Clock className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-base font-semibold text-text-heading">{item.name}</p>
                <p className="text-sm text-text-body">{item.date}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-base font-semibold text-text-heading">{item.lessons} bài học</p>
              <p className="text-sm text-text-body">{item.minutes} phút</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

const achievementItems = [
  { icon: '🔥', name: '7 Ngày Streak', description: 'Học liên tục 7 ngày', date: '28/02/2026' },
  { icon: '⭐', name: 'Hoàn thành 20 bài', description: 'Hoàn thành 20 bài học', date: '25/02/2026' },
  { icon: '📚', name: 'Từ vựng Master', description: 'Học 500+ từ vựng', date: '20/02/2026' },
  { icon: '🎯', name: 'Shadowing Pro', description: 'Hoàn thành 10 bài shadowing', date: '15/02/2026' },
]

function AchievementsTab() {
  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-base">Thành tích đã đạt được</CardTitle>
        <p className="text-sm text-text-muted">Các cột mốc quan trọng trong hành trình học tập</p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {achievementItems.map((a, i) => (
            <div key={i} className="flex items-start gap-4 rounded-xl border border-black/10 bg-gradient-to-br from-white to-[#f9fafb] p-4">
              <span className="text-4xl leading-none">{a.icon}</span>
              <div>
                <p className="font-bold text-text-heading">{a.name}</p>
                <p className="text-sm text-text-body">{a.description}</p>
                <div className="mt-1 flex items-center gap-1 text-xs text-text-muted">
                  <Calendar className="h-3 w-3" />
                  {a.date}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function SettingsTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Cài đặt tài khoản</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {[
          { label: 'Thông báo email', description: 'Nhận thông báo qua email về tiến độ học', enabled: true },
          { label: 'Nhắc nhở học tập', description: 'Nhắc nhở hàng ngày vào 20:00', enabled: true },
          { label: 'Hiển thị hồ sơ', description: 'Cho phép người khác xem hồ sơ của bạn', enabled: false },
        ].map((setting, i) => (
          <div key={i} className="flex items-center justify-between rounded-xl border border-black/10 p-4">
            <div>
              <p className="font-medium text-text-heading">{setting.label}</p>
              <p className="text-sm text-text-muted">{setting.description}</p>
            </div>
            <div
              className={`relative h-6 w-11 cursor-pointer rounded-full transition-colors ${
                setting.enabled ? 'bg-primary' : 'bg-gray-200'
              }`}
            >
              <div
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                  setting.enabled ? 'left-5' : 'left-0.5'
                }`}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export default function ProfilePage() {
  const { user } = useAuthStore()

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('vi-VN', {
        year: 'numeric',
        month: 'long',
      })
    : 'Tháng 1, 2024'

  const watchTimeFormatted = user?.stats
    ? formatWatchTime(user.stats.totalWatchTimeSeconds)
    : '0 giờ'

  return (
    <AuthGuard>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-text-heading">Quản lý tài khoản</h1>
            <p className="text-sm text-text-muted">Quản lý thông tin và cài đặt tài khoản của bạn</p>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row">
          {/* Left sidebar */}
          <div className="w-full lg:w-[340px] xl:w-[380px] shrink-0 space-y-4">
            {/* Avatar card */}
            <Card>
              <CardContent className="pt-6">
                {/* Avatar */}
                <div className="flex flex-col items-center">
                  <div className="relative mb-4">
                    <Avatar className="h-28 w-28">
                      {user?.avatarUrl && (
                        <AvatarImage src={user.avatarUrl} alt={user?.displayName} />
                      )}
                      <AvatarFallback className="text-2xl">
                        {user ? getInitials(user.displayName) : 'NV'}
                      </AvatarFallback>
                    </Avatar>
                    <button className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white shadow-md hover:bg-primary-dark transition-colors">
                      <Camera className="h-4 w-4" />
                    </button>
                  </div>

                  <h2 className="text-xl font-bold text-text-heading">{user?.displayName}</h2>
                  <p className="mt-0.5 text-sm text-text-muted">{user?.email}</p>

                  <Badge variant="premium" className="mt-3 px-3 py-1">
                    Premium
                  </Badge>
                </div>

                <Separator className="my-5" />

                {/* Member info */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-muted">Thành viên từ</span>
                    <span className="font-medium text-text-heading">{memberSince}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1 text-text-muted">
                      <Flame className="h-3.5 w-3.5 text-orange-500" />
                      Chuỗi ngày học
                    </span>
                    <span className="font-medium text-text-heading">
                      🔥 {user?.stats?.currentStreakDays ?? 7} ngày
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1 text-text-muted">
                      <Clock className="h-3.5 w-3.5 text-blue-500" />
                      Tổng thời gian
                    </span>
                    <span className="font-medium text-text-heading">{watchTimeFormatted}</span>
                  </div>
                </div>

                <Separator className="my-5" />

                {/* Daily goal */}
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-medium text-text-heading">Mục tiêu hàng ngày</p>
                    <span className="text-xs text-text-muted">60 phút</span>
                  </div>
                  <Progress value={75} className="h-2" />
                  <p className="mt-2 text-xs text-text-muted">Đã học 45 phút hôm nay</p>
                </div>

                <Separator className="my-5" />

                {/* Stats grid */}
                <div className="grid grid-cols-2 gap-3">
                  {statCards.map((stat, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-black/5 bg-gray-50 p-3 text-center"
                    >
                      <div
                        className={`mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-lg ${stat.bg}`}
                      >
                        <stat.icon className={`h-4 w-4 ${stat.color}`} />
                      </div>
                      <p className="text-lg font-bold text-text-heading">{stat.value}</p>
                      <p className="text-xs text-text-muted">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right content */}
          <div className="flex-1 min-w-0">
            <Tabs defaultValue="info">
              <TabsList className="mb-6 w-full sm:w-auto">
                <TabsTrigger value="info" className="gap-1.5">
                  <Pencil className="h-3.5 w-3.5" />
                  Thông tin
                </TabsTrigger>
                <TabsTrigger value="history" className="gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" />
                  Lịch sử
                </TabsTrigger>
                <TabsTrigger value="achievements" className="gap-1.5">
                  <Award className="h-3.5 w-3.5" />
                  Thành tích
                </TabsTrigger>
                <TabsTrigger value="settings" className="gap-1.5">
                  <Settings className="h-3.5 w-3.5" />
                  Cài đặt
                </TabsTrigger>
              </TabsList>

              <TabsContent value="info">
                {user && <PersonalInfoTab user={user} />}
              </TabsContent>

              <TabsContent value="history">
                <HistoryTab />
              </TabsContent>

              <TabsContent value="achievements">
                <AchievementsTab />
              </TabsContent>

              <TabsContent value="settings">
                <SettingsTab />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
