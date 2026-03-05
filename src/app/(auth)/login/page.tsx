'use client'
import React, { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle, ArrowLeft, Eye, EyeOff } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useAuthStore } from '@/stores/auth-store'
import apiClient from '@/lib/api-client'
import { DEV_USER } from '@/lib/dev-user'

const passwordRule = z
  .string()
  .min(8, 'Mật khẩu phải có ít nhất 8 ký tự')
  .regex(/[A-Z]/, 'Mật khẩu phải có ít nhất 1 chữ hoa')
  .regex(/[a-z]/, 'Mật khẩu phải có ít nhất 1 chữ thường')
  .regex(/\d/, 'Mật khẩu phải có ít nhất 1 chữ số')
  .regex(/[@$!%*?&]/, 'Mật khẩu phải có ít nhất 1 ký tự đặc biệt (@$!%*?&)')

const loginSchema = z.object({
  email: z.string().email('Email không hợp lệ'),
  password: z.string().min(1, 'Vui lòng nhập mật khẩu'),
  rememberMe: z.boolean().optional(),
})

const registerSchema = z
  .object({
    displayName: z.string().min(2, 'Họ và tên phải có ít nhất 2 ký tự'),
    email: z.string().email('Email không hợp lệ'),
    password: passwordRule,
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Mật khẩu xác nhận không khớp',
    path: ['confirmPassword'],
  })

type LoginFormData = z.infer<typeof loginSchema>
type RegisterFormData = z.infer<typeof registerSchema>

const features = [
  {
    title: 'Học Shadowing hiệu quả',
    description: 'Luyện phát âm chuẩn với video thực tế',
  },
  {
    title: 'Học từ vựng qua video',
    description: 'Ghi nhớ từ vựng trong ngữ cảnh thực tế',
  },
  {
    title: 'Luyện thi trực tuyến',
    description: 'Hàng ngàn bài thi mô phỏng chuẩn quốc tế',
  },
]

const FacebookIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="#1877F2">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
)

const PasswordInput = React.forwardRef<HTMLInputElement, React.ComponentProps<typeof Input>>(
  function PasswordInput({ id, placeholder, ...props }, ref) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative">
      <Input
        id={id}
        type={show ? 'text' : 'password'}
        placeholder={placeholder}
        className="pr-10"
        ref={ref}
        {...props}
      />
      <button
        type="button"
        tabIndex={-1}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-heading transition-colors"
        onClick={() => setShow((v) => !v)}
      >
        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  )
})

function LoginForm() {
  const router = useRouter()
  const { setUser } = useAuthStore()
  const [error, setError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { rememberMe: false },
  })

  const rememberMe = watch('rememberMe')

  const onSubmit = async (data: LoginFormData) => {
    setError('')
    if (process.env.NEXT_PUBLIC_BYPASS_AUTH === 'true') {
      setUser(DEV_USER)
      router.push('/dashboard')
      return
    }
    try {
      const res = await apiClient.post('/auth/login', {
        email: data.email,
        password: data.password,
      })
      if (res.data.success && res.data.data?.user) {
        setUser(res.data.data.user)
        router.push('/dashboard')
      } else {
        setError(res.data.error?.message || 'Đăng nhập thất bại')
      }
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { error?: { message?: string } } } }
      setError(axiosErr.response?.data?.error?.message || 'Đăng nhập thất bại. Vui lòng thử lại.')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 border border-red-200">
          {error}
        </div>
      )}

      <div className="space-y-1.5">
        <Label htmlFor="login-email">Email</Label>
        <Input
          id="login-email"
          type="email"
          placeholder="email@example.com"
          {...register('email')}
        />
        {errors.email && (
          <p className="text-xs text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="login-password">Mật khẩu</Label>
        <PasswordInput
          id="login-password"
          placeholder="••••••••"
          {...register('password')}
        />
        {errors.password && (
          <p className="text-xs text-red-500">{errors.password.message}</p>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Checkbox
            id="remember"
            checked={!!rememberMe}
            onCheckedChange={(checked) => setValue('rememberMe', !!checked)}
          />
          <Label htmlFor="remember" className="cursor-pointer text-sm font-normal text-text-body">
            Ghi nhớ đăng nhập
          </Label>
        </div>
        <Link
          href="/forgot-password"
          className="text-sm text-primary hover:text-primary-dark transition-colors"
        >
          Quên mật khẩu?
        </Link>
      </div>

      <Button
        type="submit"
        className="w-full"
        size="lg"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Đang đăng nhập...
          </span>
        ) : (
          'Đăng nhập'
        )}
      </Button>

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-black/10" />
        </div>
        <div className="relative flex justify-center text-xs text-text-muted">
          <span className="bg-white px-3">HOẶC ĐĂNG NHẬP VỚI</span>
        </div>
      </div>

      {/* Social buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button type="button" variant="outline" className="gap-2">
          <svg className="h-4 w-4" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          Google
        </Button>
        <Button type="button" variant="outline" className="gap-2">
          <FacebookIcon />
          Facebook
        </Button>
      </div>
    </form>
  )
}

function RegisterForm() {
  const router = useRouter()
  const { setUser } = useAuthStore()
  const [error, setError] = useState('')
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  const onSubmit = async (data: RegisterFormData) => {
    setError('')
    try {
      const res = await apiClient.post('/auth/register', {
        displayName: data.displayName,
        email: data.email,
        password: data.password,
      })
      if (res.data.success && res.data.data?.user) {
        setUser(res.data.data.user)
        router.push('/dashboard')
      } else {
        setError(res.data.error?.message || 'Đăng ký thất bại')
      }
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { error?: { message?: string } } } }
      setError(axiosErr.response?.data?.error?.message || 'Đăng ký thất bại. Vui lòng thử lại.')
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 border border-red-200">
          {error}
        </div>
      )}

      <div className="space-y-1.5">
        <Label htmlFor="reg-name">Họ và tên</Label>
        <Input id="reg-name" placeholder="Nguyễn Văn A" {...register('displayName')} />
        {errors.displayName && (
          <p className="text-xs text-red-500">{errors.displayName.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="reg-email">Email</Label>
        <Input id="reg-email" type="email" placeholder="email@example.com" {...register('email')} />
        {errors.email && (
          <p className="text-xs text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="reg-password">Mật khẩu</Label>
        <PasswordInput id="reg-password" placeholder="••••••••" {...register('password')} />
        {errors.password && (
          <p className="text-xs text-red-500">{errors.password.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="reg-confirm">Xác nhận mật khẩu</Label>
        <PasswordInput
          id="reg-confirm"
          placeholder="••••••••"
          {...register('confirmPassword')}
        />
        {errors.confirmPassword && (
          <p className="text-xs text-red-500">{errors.confirmPassword.message}</p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full"
        size="lg"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Đang đăng ký...
          </span>
        ) : (
          'Đăng ký'
        )}
      </Button>
    </form>
  )
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#dbeafe] via-[#eff6ff] to-white p-6">
      <div className="flex w-full max-w-[1000px] overflow-hidden rounded-2xl border border-black/10 bg-white shadow-xl">

        {/* Left panel */}
        <div className="hidden flex-col justify-center bg-gradient-to-br from-[#eff6ff] to-[#dbeafe]/30 px-10 py-10 lg:flex lg:w-[45%]">
          <Link href="/" className="mb-8 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#155dfc] to-[#1447e6] shadow-md shadow-primary/20">
              <span className="text-sm font-bold text-white">GL</span>
            </div>
            <span className="bg-gradient-to-r from-[#155dfc] to-[#1447e6] bg-clip-text text-xl font-bold text-transparent">
              GLStudy
            </span>
          </Link>

          <h1 className="mb-3 text-3xl font-bold leading-tight text-[#101828]">
            Chào mừng đến với
            <br />
            <span className="bg-gradient-to-r from-[#155dfc] to-[#1447e6] bg-clip-text text-transparent">
              GLStudy
            </span>
          </h1>

          <p className="mb-8 text-sm text-text-body">
            Nền tảng học tiếng Anh trực tuyến hiệu quả cho người Việt
          </p>

          <ul className="space-y-4">
            {features.map((f, i) => (
              <li key={i} className="flex items-start gap-3">
                <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-text-heading">{f.title}</p>
                  <p className="text-xs text-text-body">{f.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Divider */}
        <div className="hidden w-px bg-black/10 lg:block" />

        {/* Right panel */}
        <div className="flex flex-1 flex-col justify-center px-8 py-10">
          {/* Mobile logo */}
          <div className="mb-6 flex items-center gap-3 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#155dfc] to-[#1447e6]">
              <span className="text-xs font-bold text-white">GL</span>
            </div>
            <span className="bg-gradient-to-r from-[#155dfc] to-[#1447e6] bg-clip-text text-lg font-bold text-transparent">
              GLStudy
            </span>
          </div>

          <div className="mb-6">
            <h2 className="text-xl font-bold text-text-heading">
              Đăng nhập hoặc Đăng ký
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Truy cập vào hàng trăm bài học và bài thi trực tuyến
            </p>
          </div>

          <Tabs defaultValue="login">
            <TabsList className="mb-5 w-full">
              <TabsTrigger value="login" className="flex-1">
                Đăng nhập
              </TabsTrigger>
              <TabsTrigger value="register" className="flex-1">
                Đăng ký
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login">
              <LoginForm />
            </TabsContent>

            <TabsContent value="register">
              <RegisterForm />
            </TabsContent>
          </Tabs>

          <div className="mt-5 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-primary hover:text-primary-dark transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Quay lại trang chủ
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
