import type { Bird } from '@/data/types'
import { Link } from '@tanstack/react-router'
import { BirdPhoto } from './BirdPhoto'
import { RarityBadge } from './RarityBadge'

interface BirdCardProps {
  bird: Bird
  collected: boolean
}

export function BirdCard({ bird, collected }: BirdCardProps) {
  return (
    <Link
      to="/bird/$birdId"
      params={{ birdId: bird.id }}
      className="block bg-white rounded-[22px] p-[11px] cursor-pointer relative"
      style={{ boxShadow: '0 6px 16px rgba(40,50,42,.07)' }}
    >
      <div className="absolute top-4 left-4 z-10 font-display font-semibold text-[12px] text-[#C9A227] bg-[#FFF8E2] px-2 py-[2px] rounded-[10px]">
        №{bird.num}
      </div>

      <BirdPhoto id={bird.id} color={bird.color} alt={bird.short} style={{ height: 118 }} />

      <div className="font-display font-semibold text-[15px] text-[#26332b] mt-[10px] mx-[2px] leading-[1.15]">
        {bird.name}
      </div>

      <div className="flex items-center justify-between mt-[6px] mx-[2px] mb-[2px]">
        <RarityBadge rarity={bird.rarity} rarityN={bird.rarityN} />
        {collected && (
          <span className="w-[22px] h-[22px] rounded-full bg-[#2FA66B] text-white text-[12px] flex items-center justify-center">
            ✓
          </span>
        )}
      </div>
    </Link>
  )
}
