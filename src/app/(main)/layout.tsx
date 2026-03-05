import Navbar from '@/components/layout/Navbar'
import AuthInitializer from '@/components/auth/AuthInitializer'

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <AuthInitializer />
      <div className="min-h-screen bg-bg-main">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
      </div>
    </>
  )
}
