import { cn } from '@/lib/utils'
import { useState } from 'react'

interface BirdPhotoProps {
  id: string
  color: string
  alt?: string
  className?: string
  style?: React.CSSProperties
}

export function BirdPhoto({ id, color, alt = 'photo', className, style }: BirdPhotoProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={cn('rounded-[15px] overflow-hidden flex items-center justify-center', className)}
        style={{
          background: `radial-gradient(circle at 30% 30%, ${color}33, transparent 65%),
            radial-gradient(circle at 72% 68%, ${color}22, transparent 55%), #ece4d2`,
          ...style,
        }}
      >
        <span className="font-mono text-[9px] px-[7px] py-[2px] rounded-[6px]"
          style={{ color: `${color}bb`, background: '#fffdf799' }}>
          {alt}
        </span>
      </div>
    )
  }

  return (
    <img
      src={`/imgs/${id}.jpg`}
      alt={alt}
      className={cn('rounded-[15px] object-cover block w-full', className)}
      style={style}
      onError={() => setFailed(true)}
    />
  )
}
