import Link from 'next/link'
import Image from 'next/image'
import { Clock, Tag } from 'lucide-react'
import { Video } from '@/types'
import { Badge } from '@/components/ui/badge'
import { formatDuration } from '@/lib/utils'

interface VideoCardProps {
  video: Video
}

const difficultyConfig = {
  BEGINNER: { label: 'Cơ bản', variant: 'beginner' as const },
  INTERMEDIATE: { label: 'Trung cấp', variant: 'intermediate' as const },
  ADVANCED: { label: 'Nâng cao', variant: 'advanced' as const },
}

export default function VideoCard({ video }: VideoCardProps) {
  const difficulty = difficultyConfig[video.difficultyLevel]
  const thumbnailUrl =
    video.thumbnailUrl ||
    `https://img.youtube.com/vi/${video.youtubeVideoId}/hqdefault.jpg`

  return (
    <Link href={`/videos/${video.id}`} className="group block">
      <div className="overflow-hidden rounded-[14px] border border-black/10 bg-white shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5">
        {/* Thumbnail */}
        <div className="relative aspect-video w-full overflow-hidden bg-gray-100">
          <Image
            src={thumbnailUrl}
            alt={video.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          {/* Duration overlay */}
          <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-md bg-black/70 px-2 py-0.5 text-xs text-white">
            <Clock className="h-3 w-3" />
            {formatDuration(video.durationSeconds)}
          </div>
          {/* Difficulty badge overlay */}
          <div className="absolute top-2 left-2">
            <Badge variant={difficulty.variant}>{difficulty.label}</Badge>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="mb-2 line-clamp-2 text-sm font-semibold text-text-heading leading-snug group-hover:text-primary transition-colors">
            {video.title}
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-text-muted">
            <Tag className="h-3 w-3" />
            <span>{video.category}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
