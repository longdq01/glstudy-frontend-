export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#eff6ff] via-white to-[#eff6ff]">
      {children}
    </div>
  )
}
