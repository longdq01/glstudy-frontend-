'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, Clock, Bookmark, Share2, Settings2, Volume2 } from 'lucide-react'
import AuthGuard from '@/components/auth/AuthGuard'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const speeds = ['0.5x', '0.75x', '1x', '1.25x', '1.5x']

const transcript = [
  {
    time: '00:00',
    speaker: 'Waiter',
    en: "Good evening! Welcome to our restaurant. How many people are in your party?",
    vi: 'Chào buổi tối! Chào mừng đến nhà hàng. Quý khách có mấy người?',
    vocab: [{ word: 'party', ipa: '/ˈpɑːr.ti/', vi: 'nhóm khách (trong nhà hàng)', example: '"A party of four would like a table, please."' }],
  },
  {
    time: '00:06',
    speaker: 'Customer',
    en: 'Just two of us, please. Do you have a table by the window?',
    vi: 'Chỉ có hai người thôi. Bạn có bàn gần cửa sổ không?',
    vocab: [{ word: 'by the window', ipa: '/baɪ ðə ˈwɪn.doʊ/', vi: 'gần cửa sổ', example: '"I prefer to sit by the window."' }],
  },
  {
    time: '00:11',
    speaker: 'Waiter',
    en: "Certainly! Let me show you to your table. Here's the menu.",
    vi: 'Dạ được ạ! Để tôi dẫn quý khách đến bàn. Đây là thực đơn.',
    vocab: [{ word: 'certainly', ipa: '/ˈsɜːr.tən.li/', vi: 'chắc chắn rồi, dạ được ạ', example: '"Certainly, I\'ll help you with that."' }],
  },
  {
    time: '00:16',
    speaker: 'Customer',
    en: 'Thank you. Could you recommend any specialties of the house?',
    vi: 'Cảm ơn. Bạn có thể gợi ý món đặc sản của nhà hàng không?',
    vocab: [
      { word: 'specialty', ipa: '/ˈspeʃ.əl.ti/', vi: 'món đặc sản', example: '"The seafood pasta is our specialty."' },
      { word: 'recommend', ipa: '/ˌrek.əˈmend/', vi: 'gợi ý, đề xuất', example: '"I recommend trying the chef\'s special."' },
    ],
  },
  {
    time: '00:23',
    speaker: 'Waiter',
    en: 'Our grilled salmon with lemon butter sauce is very popular. We also have an excellent beef tenderloin.',
    vi: 'Cá hồi nướng với sốt bơ chanh của chúng tôi rất phổ biến. Chúng tôi cũng có thăn bò tuyệt hảo.',
    vocab: [
      { word: 'grilled', ipa: '/ɡrɪld/', vi: 'nướng', example: '"I\'d like the grilled chicken, please."' },
      { word: 'tenderloin', ipa: '/ˈten.dɚ.lɔɪn/', vi: 'thăn (thịt)', example: '"The beef tenderloin is cooked to perfection."' },
    ],
  },
]

const relatedVideos = [
  { id: 2, title: 'At the Hotel - Check In & Out', duration: '10:15', img: 'https://picsum.photos/seed/hotel/320/180' },
  { id: 3, title: 'Shopping at the Mall', duration: '9:45', img: 'https://picsum.photos/seed/shopping/320/180' },
  { id: 4, title: 'Business Meeting - Making Proposals', duration: '12:30', img: 'https://picsum.photos/seed/meeting/320/180' },
]

const allVocab = transcript.flatMap((line) => line.vocab)

export default function ShadowingLessonPage() {
  const [activeSpeed, setActiveSpeed] = useState('1x')

  return (
    <AuthGuard>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left: video + tabs */}
        <div className="lg:col-span-2 space-y-4">
          {/* Back link */}
          <Link href="/shadowing" className="inline-flex items-center gap-1.5 rounded-lg border border-black/10 bg-white px-3 py-1.5 text-sm text-text-body hover:bg-gray-50 transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" />
            Quay lại danh sách
          </Link>

          {/* Video player */}
          <div className="overflow-hidden rounded-2xl border border-black/10 bg-white">
            <div className="relative w-full" style={{ aspectRatio: '16/9' }}>
              <Image
                src="https://picsum.photos/seed/restaurant-full/1280/720"
                alt="At the Restaurant - Ordering Food"
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <button className="flex h-14 w-14 items-center justify-center rounded-full bg-[#030213]/80 hover:bg-[#030213] transition-colors shadow-lg">
                  <svg className="ml-0.5 h-5 w-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-5">
              {/* Title row */}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h2 className="text-lg font-bold text-text-heading">At the Restaurant - Ordering Food</h2>
                  <div className="mt-1 flex items-center gap-2">
                    <Badge variant="beginner">Beginner</Badge>
                    <span className="flex items-center gap-1 text-xs text-text-muted">
                      <Clock className="h-3 w-3" />8:30
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button className="flex h-8 w-8 items-center justify-center rounded-lg text-text-muted hover:bg-gray-100 transition-colors">
                    <Bookmark className="h-4 w-4" />
                  </button>
                  <button className="flex h-8 w-8 items-center justify-center rounded-lg text-text-muted hover:bg-gray-100 transition-colors">
                    <Share2 className="h-4 w-4" />
                  </button>
                  <button className="flex h-8 w-8 items-center justify-center rounded-lg text-text-muted hover:bg-gray-100 transition-colors">
                    <Settings2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Speed controls */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-text-body">Tốc độ:</span>
                <div className="flex gap-1">
                  {speeds.map((s) => (
                    <button
                      key={s}
                      onClick={() => setActiveSpeed(s)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                        activeSpeed === s
                          ? 'bg-[#030213] text-white'
                          : 'border border-black/10 text-text-heading hover:bg-gray-100'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Transcript & Vocabulary tabs */}
          <div className="rounded-2xl border border-black/10 bg-white p-5">
            <Tabs defaultValue="transcript">
              <TabsList className="mb-5 w-full rounded-xl bg-gray-100 p-1">
                <TabsTrigger
                  value="transcript"
                  className="flex-1 gap-2 rounded-lg text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-text-heading data-[state=inactive]:text-text-muted"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                  Transcript
                </TabsTrigger>
                <TabsTrigger
                  value="vocab"
                  className="flex-1 gap-2 rounded-lg text-sm data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-text-heading data-[state=inactive]:text-text-muted"
                >
                  <Volume2 className="h-4 w-4" />
                  Từ vựng
                </TabsTrigger>
              </TabsList>

              {/* Transcript tab */}
              <TabsContent value="transcript" className="m-0 space-y-3">
                {transcript.map((line, i) => (
                  <div key={i} className="rounded-xl border border-black/10 p-4">
                    <div className="flex items-start gap-3 mb-2">
                      <span className="shrink-0 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-mono font-semibold text-blue-600">
                        {line.time}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-text-muted mb-0.5">{line.speaker}</p>
                        <p className="text-sm font-medium text-text-heading">{line.en}</p>
                        <p className="text-sm text-text-body mt-0.5">{line.vi}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </TabsContent>

              {/* Vocab tab */}
              <TabsContent value="vocab" className="m-0 space-y-3">
                {allVocab.map((v, i) => (
                  <div key={i} className="rounded-xl border border-black/10 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-base font-bold text-purple-600">{v.word}</span>
                        <span className="text-sm text-text-muted">{v.ipa}</span>
                        <button className="text-text-muted hover:text-text-heading transition-colors">
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                      <button className="text-text-muted hover:text-text-heading transition-colors">
                        <Bookmark className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-sm text-text-heading mb-2">
                      <span className="font-medium">Nghĩa:</span> {v.vi}
                    </p>
                    <div className="rounded-lg bg-gray-50 px-3 py-2">
                      <p className="text-xs text-text-muted">
                        <span className="font-medium not-italic">Ví dụ:</span>{' '}
                        <span className="italic">{v.example}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Right: related videos */}
        <div>
          <div className="rounded-2xl border border-black/10 bg-white p-5">
            <h3 className="text-base font-bold text-text-heading">Video liên quan</h3>
            <p className="mt-0.5 mb-4 text-xs text-text-muted">Bài học cùng chủ đề</p>
            <div className="space-y-3">
              {relatedVideos.map((v) => (
                <Link
                  key={v.id}
                  href={`/shadowing/${v.id}`}
                  className="flex gap-3 rounded-xl border border-black/10 p-3 hover:bg-gray-50 transition-colors"
                >
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg">
                    <Image src={v.img} alt={v.title} fill className="object-cover" unoptimized />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-heading line-clamp-2">{v.title}</p>
                    <span className="mt-1 flex items-center gap-1 text-xs text-text-muted">
                      <Clock className="h-3 w-3" />{v.duration}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
