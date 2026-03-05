import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { CheckCircle, Play, BookOpen, Award, ArrowRight } from 'lucide-react'

const features = [
  {
    icon: '🎙️',
    title: 'Học Shadowing hiệu quả',
    description: 'Luyện phát âm chuẩn với video thực tế từ người bản ngữ',
    bg: 'from-blue-50 to-indigo-50',
    iconBg: 'bg-blue-100',
  },
  {
    icon: '📚',
    title: 'Học từ vựng qua video',
    description: 'Ghi nhớ từ vựng trong ngữ cảnh thực tế, không cần học thuộc lòng',
    bg: 'from-purple-50 to-pink-50',
    iconBg: 'bg-purple-100',
  },
  {
    icon: '📝',
    title: 'Luyện thi trực tuyến',
    description: 'Hàng ngàn bài thi mô phỏng chuẩn quốc tế IELTS, TOEIC, TOEFL',
    bg: 'from-green-50 to-emerald-50',
    iconBg: 'bg-green-100',
  },
]

const stats = [
  { value: '50,000+', label: 'Học viên' },
  { value: '5,000+', label: 'Video bài học' },
  { value: '98%', label: 'Hài lòng' },
  { value: '4.9★', label: 'Đánh giá' },
]

const heroBullets = [
  'Học Shadowing hiệu quả với video thực tế',
  'Học từ vựng qua ngữ cảnh tự nhiên',
  'Luyện thi trực tuyến chuẩn quốc tế',
]

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-black/10 bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#155dfc] to-[#1447e6]">
              <span className="text-sm font-bold text-white">GL</span>
            </div>
            <span className="bg-gradient-to-r from-[#155dfc] to-[#1447e6] bg-clip-text text-lg font-bold text-transparent">
              GLStudy
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/login">Đăng nhập</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/login">Bắt đầu miễn phí</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#eff6ff] via-[#f8faff] to-white py-20">
        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            {/* Left content */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                Nền tảng học tiếng Anh #1 Việt Nam
              </div>

              <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-[#101828] sm:text-5xl lg:text-6xl">
                Học Tiếng Anh
                <br />
                <span className="bg-gradient-to-r from-[#155dfc] to-[#1447e6] bg-clip-text text-transparent">
                  Hiệu Quả & Thú Vị
                </span>
              </h1>

              <p className="mb-8 text-lg leading-relaxed text-text-body">
                Nền tảng học tiếng Anh trực tuyến với phương pháp shadowing độc đáo, giúp bạn
                cải thiện phát âm và giao tiếp tự nhiên như người bản ngữ.
              </p>

              {/* Feature bullets */}
              <ul className="mb-10 space-y-3">
                {heroBullets.map((bullet, i) => (
                  <li key={i} className="flex items-center gap-3 text-text-body">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <CheckCircle className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm font-medium">{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <Button size="lg" asChild className="gap-2 px-8">
                  <Link href="/login">
                    Bắt đầu học ngay
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild className="gap-2 px-8">
                  <Link href="/videos">
                    <Play className="h-4 w-4 fill-current" />
                    Xem thêm
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right - Feature cards */}
            <div className="grid grid-cols-1 gap-4">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-4 rounded-[14px] bg-gradient-to-br ${feature.bg} border border-black/5 p-5 shadow-sm`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${feature.iconBg} text-2xl`}
                  >
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="mb-1 text-base font-semibold text-text-heading">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-text-body">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section id="stats" className="border-y border-black/5 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="mb-2 text-4xl font-bold text-primary">{stat.value}</div>
                <div className="text-sm font-medium text-text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-[#f9fafb] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold text-text-heading sm:text-4xl">
              Tại sao chọn GLStudy?
            </h2>
            <p className="mx-auto max-w-2xl text-text-body">
              Phương pháp học hiệu quả, được thiết kế riêng cho người Việt học tiếng Anh
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: 'Học qua nội dung thực tế',
                description:
                  'Hàng nghìn video từ các chương trình TV, phim tài liệu, và podcast thực tế giúp bạn tiếp xúc với tiếng Anh tự nhiên.',
              },
              {
                icon: Play,
                title: 'Phương pháp Shadowing',
                description:
                  'Luyện phát âm và ngữ điệu bằng cách lặp lại theo người bản ngữ trong thời gian thực, cải thiện kỹ năng nghe và nói.',
              },
              {
                icon: Award,
                title: 'Theo dõi tiến trình',
                description:
                  'Hệ thống gamification với streaks, achievements và leaderboard giúp duy trì động lực học tập mỗi ngày.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-[14px] border border-black/10 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-base font-semibold text-text-heading">{item.title}</h3>
                <p className="text-sm leading-relaxed text-text-body">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#155dfc] to-[#1447e6] py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
            Sẵn sàng bắt đầu hành trình?
          </h2>
          <p className="mb-8 text-blue-100">
            Tham gia cùng hơn 50,000 học viên đang cải thiện tiếng Anh mỗi ngày với GLStudy
          </p>
          <Button
            size="xl"
            className="bg-white text-primary hover:bg-blue-50 font-semibold"
            asChild
          >
            <Link href="/login">Bắt đầu miễn phí ngay</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/10 bg-white px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#155dfc] to-[#1447e6]">
                <span className="text-xs font-bold text-white">GL</span>
              </div>
              <span className="text-sm font-semibold text-text-heading">GLStudy</span>
            </div>
            <p className="text-sm text-text-muted">
              © 2024 GLStudy. Bản quyền thuộc về GLStudy.
            </p>
            <nav className="flex gap-4 text-sm text-text-muted">
              <a href="#" className="hover:text-primary transition-colors">Điều khoản</a>
              <a href="#" className="hover:text-primary transition-colors">Quyền riêng tư</a>
              <a href="#" className="hover:text-primary transition-colors">Liên hệ</a>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}
