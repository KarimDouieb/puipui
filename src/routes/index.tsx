import { BirdCard } from '@/components/BirdCard'
import { LocalitySheet } from '@/components/LocalitySheet'
import { BIRDS } from '@/data/birds'
import { useAppStore } from '@/store/useAppStore'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: BirdListPage,
})

const FILTERS = ['Tous', 'À découvrir', 'Collectés', 'Rares'] as const
type Filter = (typeof FILTERS)[number]

function BirdListPage() {
  const { collected, locality } = useAppStore()
  const [localityOpen, setLocalityOpen] = useState(false)
  const [filter, setFilter] = useState<Filter>('Tous')

  const visibleBirds = BIRDS.filter((b) => {
    if (filter === 'À découvrir') return !collected.includes(b.id)
    if (filter === 'Collectés') return collected.includes(b.id)
    if (filter === 'Rares') return b.rarityN >= 3
    return true
  })

  return (
    <div className="absolute inset-0 overflow-y-auto scrollbar-none">
      {/* Header */}
      <div
        className="sticky top-0 z-10 px-5 pt-14 pb-6 rounded-b-[30px]"
        style={{ background: 'linear-gradient(160deg,#2FA66B,#268A58)' }}
      >
        <div className="flex justify-between items-center">
          <button
            className="flex items-center gap-1.5 px-[13px] py-[7px] rounded-[22px]"
            style={{ background: 'rgba(255,255,255,.18)' }}
            onClick={() => setLocalityOpen(true)}
          >
            <span className="text-[15px]">📍</span>
            <span className="font-body font-extrabold text-[14px] text-white">{locality}</span>
            <span className="text-[11px] text-white/80">▾</span>
          </button>
          <Link
            to="/profil"
            className="w-10 h-10 rounded-full bg-[#F7C948] flex items-center justify-center text-xl"
            style={{ boxShadow: '0 4px 10px rgba(0,0,0,.12)' }}
          >
            🧒
          </Link>
        </div>

        <div className="mt-4">
          <div className="font-display font-bold text-[26px] text-white leading-tight">
            Mes oiseaux
          </div>
          <div className="font-body font-bold text-[13px] text-white/80 mt-1">
            {collected.length} / {BIRDS.length} collectés
          </div>
          {/* Progress bar */}
          <div className="mt-3 h-2 bg-white/25 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-white/80 transition-all"
              style={{ width: `${(collected.length / BIRDS.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-[9px] px-5 pt-[18px] pb-1 overflow-x-auto scrollbar-none">
        {FILTERS.map((f) => (
          <button
            key={f}
            className="flex-none font-body font-extrabold text-[13px] px-[15px] py-[7px] rounded-[20px] transition-colors"
            style={{
              background: f === filter ? '#2FA66B' : '#fff',
              color: f === filter ? '#fff' : '#5e5847',
              boxShadow: f === filter ? 'none' : '0 2px 6px rgba(0,0,0,.05)',
            }}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Bird grid */}
      <div className="grid grid-cols-2 gap-[14px] px-4 pt-[14px] pb-[110px]">
        {visibleBirds.map((bird) => (
          <BirdCard
            key={bird.id}
            bird={bird}
            collected={collected.includes(bird.id)}
          />
        ))}
      </div>

      <LocalitySheet open={localityOpen} onClose={() => setLocalityOpen(false)} />
    </div>
  )
}
