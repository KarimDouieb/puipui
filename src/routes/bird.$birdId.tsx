import { BirdPhoto } from '@/components/BirdPhoto'
import { StarBar } from '@/components/StarBar'
import { getBird } from '@/data/birds'
import { useAppStore } from '@/store/useAppStore'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/bird/$birdId')({
  component: BirdFichePage,
})

function BirdFichePage() {
  const { birdId } = Route.useParams()
  const bird = getBird(birdId)
  const { collected, chantPlaying, setChantPlaying } = useAppStore()
  const isCollected = collected.includes(bird.id)
  const [expanded, setExpanded] = useState<string | null>(null)

  const toggle = (key: string) => setExpanded((p) => (p === key ? null : key))

  return (
    <div className="absolute inset-0 overflow-y-auto scrollbar-none bg-[#FBF7EF]">
      {/* Sticky back button */}
      <div className="sticky top-0 z-10 flex justify-between items-center px-[18px] pt-[50px] pb-3"
        style={{ background: 'linear-gradient(#FBF7EF, #FBF7EF 70%, rgba(251,247,239,0))' }}>
        <Link
          to="/"
          className="w-[42px] h-[42px] rounded-[14px] bg-white flex items-center justify-center text-xl"
          style={{ boxShadow: '0 3px 9px rgba(0,0,0,.08)' }}
        >
          ‹
        </Link>
        {isCollected && (
          <span className="font-body font-extrabold text-[12px] text-[#2FA66B] bg-[#E8F7EF] px-3 py-1 rounded-full">
            ✓ Collecté
          </span>
        )}
      </div>

      <div className="px-4 pb-[120px]">
        {/* Card */}
        <div
          className="rounded-[26px] p-3"
          style={{
            background: 'linear-gradient(150deg,#F7C948,#E9A82F)',
            boxShadow: '0 14px 30px rgba(233,168,47,.4),inset 0 0 0 1px rgba(255,255,255,.5)',
          }}
        >
          <div className="bg-[#fffdf7] rounded-[19px] p-[13px]"
            style={{ boxShadow: 'inset 0 0 0 1.5px rgba(0,0,0,.05)' }}>
            {/* Name bar */}
            <div
              className="flex justify-between items-center rounded-[14px] px-[15px] py-[11px]"
              style={{ background: bird.color }}
            >
              <div>
                <div className="font-display font-bold text-[22px] text-white leading-none">
                  {bird.name}
                </div>
                <div className="font-body italic font-bold text-[12px] text-white/85 mt-[3px]">
                  {bird.sci}
                </div>
              </div>
              <div className="font-display font-semibold text-[16px] text-white">№{bird.num}</div>
            </div>

            {/* Photo */}
            <div className="mt-[11px] rounded-[14px] overflow-hidden border-[3px] border-[#F1E4BE]">
              <BirdPhoto id={bird.id} color={bird.color} alt={`photo · ${bird.short}`} style={{ height: 210 }} />
            </div>

            {/* Type badges */}
            <div className="flex gap-2 mt-3 flex-wrap">
              {bird.types.map((t) => (
                <span key={t.label}
                  className="font-body font-extrabold text-[12px] text-[#3a4640] bg-[#EEF3EA] px-3 py-[5px] rounded-[20px]">
                  {t.icon} {t.label}
                </span>
              ))}
            </div>

            {/* Chant player */}
            <button
              className="w-full flex items-center justify-between mt-3 px-4 py-3 rounded-[14px] transition-colors"
              style={{
                background: chantPlaying === bird.id ? '#2FA66B' : '#F1ECE0',
              }}
              onClick={() => setChantPlaying(chantPlaying === bird.id ? null : bird.id)}
            >
              <span className="font-body font-extrabold text-[13px]"
                style={{ color: chantPlaying === bird.id ? '#fff' : '#3a4640' }}>
                {chantPlaying === bird.id ? '⏸ Chant en cours…' : '▶ Écouter le chant'}
              </span>
              <StarBar value={bird.chantN} onColor={chantPlaying === bird.id ? '#fff' : '#2FA66B'} />
            </button>
          </div>
        </div>

        {/* Info rows */}
        <div className="mt-4 flex flex-col gap-3">
          <InfoRow icon="🏠" label="Habitat" text={bird.habitat} />
          <InfoRow icon="🍽️" label="Régime" text={bird.regime} />
          <InfoRow icon="📏" label="Taille" text={bird.taille} />
          <InfoRow icon="🪶" label="Plumage" text={bird.plumes} />

          {/* Visibility */}
          <div className="bg-white rounded-[18px] px-4 py-[14px]"
            style={{ boxShadow: '0 3px 10px rgba(0,0,0,.05)' }}>
            <div className="flex items-center justify-between">
              <span className="font-body font-extrabold text-[13px] text-[#26332b]">👁️ Visibilité</span>
              <StarBar value={bird.visN} onColor={bird.color} />
            </div>
          </div>

          {/* Status */}
          {bird.warning && (
            <div className="bg-[#FFF3E0] border border-[#FFB74D] rounded-[18px] px-4 py-[14px]">
              <div className="font-body font-extrabold text-[13px] text-[#E65100]">
                ⚠️ {bird.statut}
              </div>
            </div>
          )}

          {/* Threats */}
          <div
            className="bg-white rounded-[18px] px-4 py-[14px] cursor-pointer"
            style={{ boxShadow: '0 3px 10px rgba(0,0,0,.05)' }}
            onClick={() => toggle('threats')}
          >
            <div className="flex items-center justify-between">
              <span className="font-body font-extrabold text-[13px] text-[#26332b]">😨 Menaces</span>
              <span className="text-[#9a8f7a] text-sm">{expanded === 'threats' ? '▲' : '▼'}</span>
            </div>
            {expanded === 'threats' && (
              <div className="flex gap-3 mt-3 flex-wrap">
                {bird.ennemis.map((e) => (
                  <span key={e.label} className="font-body font-bold text-[12px] text-[#5e5847] bg-[#F5F0E8] px-3 py-2 rounded-[12px]">
                    {e.emoji} {e.label}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Distribution */}
          <div className="bg-white rounded-[18px] px-4 py-[14px]"
            style={{ boxShadow: '0 3px 10px rgba(0,0,0,.05)' }}>
            <div className="font-body font-extrabold text-[13px] text-[#26332b] mb-1">🌍 Répartition</div>
            <div className="font-body text-[13px] text-[#5e5847]">{bird.pays}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

function InfoRow({ icon, label, text }: { icon: string; label: string; text: string }) {
  return (
    <div className="bg-white rounded-[18px] px-4 py-[14px]"
      style={{ boxShadow: '0 3px 10px rgba(0,0,0,.05)' }}>
      <div className="font-body font-extrabold text-[13px] text-[#26332b] mb-[3px]">
        {icon} {label}
      </div>
      <div className="font-body text-[13px] text-[#5e5847] leading-snug">{text}</div>
    </div>
  )
}
