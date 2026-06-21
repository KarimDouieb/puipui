import { BirdPhoto } from '@/components/BirdPhoto'
import { BIRDS } from '@/data/birds'
import { useAppStore } from '@/store/useAppStore'
import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/badges')({
  component: BadgesPage,
})

function BadgesPage() {
  const { collected } = useAppStore()
  const total = BIRDS.length

  return (
    <div className="absolute inset-0 overflow-y-auto scrollbar-none bg-[#FBF7EF]">
      {/* Header */}
      <div
        className="px-5 pt-14 pb-6 rounded-b-[30px]"
        style={{ background: 'linear-gradient(160deg,#F2603C,#D94E2B)' }}
      >
        <div className="font-display font-bold text-[26px] text-white">Mes badges</div>
        <div className="font-body font-bold text-[13px] text-white/80 mt-1">
          {collected.length} sur {total} oiseaux identifiés
        </div>
        <div className="mt-3 h-2 bg-white/25 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full bg-white/80"
            style={{ width: `${(collected.length / total) * 100}%` }}
          />
        </div>
      </div>

      <div className="px-4 pt-4 pb-[110px]">
        {/* Collected */}
        {collected.length > 0 && (
          <div className="mb-6">
            <div className="font-display font-bold text-[16px] text-[#26332b] mb-3">
              ✅ Collectés ({collected.length})
            </div>
            <div className="grid grid-cols-3 gap-3">
              {BIRDS.filter((b) => collected.includes(b.id)).map((bird) => (
                <Link
                  key={bird.id}
                  to="/bird/$birdId"
                  params={{ birdId: bird.id }}
                  className="flex flex-col items-center gap-1"
                >
                  <div className="w-full rounded-[16px] overflow-hidden border-2 border-[#2FA66B]/30"
                    style={{ height: 80 }}>
                    <BirdPhoto id={bird.id} color={bird.color} alt={bird.short} style={{ height: 80 }} />
                  </div>
                  <span className="font-body font-bold text-[10px] text-[#26332b] text-center leading-tight">
                    {bird.short}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Locked */}
        <div>
          <div className="font-display font-bold text-[16px] text-[#26332b] mb-3">
            🔒 À découvrir ({total - collected.length})
          </div>
          <div className="grid grid-cols-3 gap-3">
            {BIRDS.filter((b) => !collected.includes(b.id)).map((bird) => (
              <div key={bird.id} className="flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-[16px] overflow-hidden border-2 border-dashed border-[#D6CEBD] flex items-center justify-center"
                  style={{ height: 80, background: '#F0EBE0' }}
                >
                  <span className="text-[24px] opacity-30">🐦</span>
                </div>
                <span className="font-body font-bold text-[10px] text-[#9a8f7a] text-center leading-tight">
                  №{bird.num}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
