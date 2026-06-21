import type { Bird } from '@/data/types'

const RARITY_COLORS: Record<number, { bg: string; text: string }> = {
  1: { bg: '#E8F7EF', text: '#1A7A46' },
  2: { bg: '#FFF4E0', text: '#A05C00' },
  3: { bg: '#F0EAFF', text: '#6B3DAA' },
  4: { bg: '#FDE8E8', text: '#B82020' },
}

interface RarityBadgeProps {
  rarity: Bird['rarity']
  rarityN: Bird['rarityN']
}

export function RarityBadge({ rarity, rarityN }: RarityBadgeProps) {
  const colors = RARITY_COLORS[rarityN] ?? RARITY_COLORS[1]!
  return (
    <span
      className="font-body font-extrabold text-[11px] px-[9px] py-[3px] rounded-[11px]"
      style={{ background: colors.bg, color: colors.text }}
    >
      {rarity}
    </span>
  )
}
