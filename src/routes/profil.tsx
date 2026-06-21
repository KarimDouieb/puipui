import { BirdPhoto } from '@/components/BirdPhoto'
import { BIRDS } from '@/data/birds'
import { useAppStore } from '@/store/useAppStore'
import { generateClient } from 'aws-amplify/data'
import { Schema } from '../../amplify/data/resource'
import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/profil')({
  component: ProfilPage,
})

const client = generateClient<Schema>()

const MILESTONES = [
  { n: 5, label: 'Premier vol', emoji: '🐣' },
  { n: 10, label: 'Observateur', emoji: '👀' },
  { n: 15, label: 'Naturaliste', emoji: '🔭' },
  { n: 20, label: 'Expert Natagora', emoji: '🏆' },
]

function ProfilPage() {
  const { collected, username, userId, locality } = useAppStore()
  const total = BIRDS.length
  const pct = Math.round((collected.length / total) * 100)
  const recentBirds = BIRDS.filter((b) => collected.includes(b.id)).slice(-4).reverse()
  const nextMilestone = MILESTONES.find((m) => m.n > collected.length) ?? MILESTONES[MILESTONES.length - 1]

  const [cloudCount, setCloudCount] = useState<number | null>(null)

  useEffect(() => {
    client.models.Capture.list({
      filter: { userId: { eq: userId } },
    }).then(({ data }) => {
      setCloudCount(data.length)
    }).catch(console.error)
  }, [userId])

  const displayName = username || 'Naturaliste junior'
  const syncedText = cloudCount !== null ? `${cloudCount} capture${cloudCount !== 1 ? 's' : ''} synchronisée${cloudCount !== 1 ? 's' : ''}` : '…'

  return (
    <div className="absolute inset-0 overflow-y-auto scrollbar-none bg-[#FBF7EF]">
      {/* Header */}
      <div
        className="px-5 pt-14 pb-8 rounded-b-[30px] text-center"
        style={{ background: 'linear-gradient(160deg,#3DA5E8,#2280C0)' }}
      >
        <div className="w-20 h-20 rounded-full bg-[#F7C948] mx-auto flex items-center justify-center text-[44px] mb-3"
          style={{ boxShadow: '0 6px 18px rgba(0,0,0,.2)' }}>
          {displayName.split(' ')[0]}
        </div>
        <div className="font-display font-bold text-[22px] text-white">{displayName}</div>
        <div className="font-body font-bold text-[13px] text-white/80 mt-1">{locality}, Belgique 🇧🇪</div>
        <div className="font-body text-[12px] text-white/60 mt-1">☁️ {syncedText}</div>
      </div>

      <div className="px-4 pt-5 pb-[110px] flex flex-col gap-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { n: collected.length, label: 'Identifiés', color: '#2FA66B' },
            { n: total - collected.length, label: 'À découvrir', color: '#E9A82F' },
            { n: pct + '%', label: 'Complétion', color: '#3DA5E8' },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-[18px] p-3 text-center"
              style={{ boxShadow: '0 3px 10px rgba(0,0,0,.05)' }}>
              <div className="font-display font-bold text-[24px]" style={{ color: s.color }}>{s.n}</div>
              <div className="font-body font-bold text-[11px] text-[#9a8f7a] mt-[2px]">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Next milestone */}
        <div className="bg-white rounded-[22px] px-4 py-4"
          style={{ boxShadow: '0 3px 10px rgba(0,0,0,.05)' }}>
          <div className="font-body font-extrabold text-[13px] text-[#26332b] mb-3">
            {nextMilestone.emoji} Prochain badge : {nextMilestone.label}
          </div>
          <div className="h-3 bg-[#F0EBE0] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-[#3DA5E8] transition-all"
              style={{ width: `${Math.min((collected.length / nextMilestone.n) * 100, 100)}%` }}
            />
          </div>
          <div className="font-body font-bold text-[12px] text-[#9a8f7a] mt-2">
            {collected.length} / {nextMilestone.n} oiseaux
          </div>
        </div>

        {/* Recent sightings */}
        {recentBirds.length > 0 && (
          <div>
            <div className="font-display font-bold text-[16px] text-[#26332b] mb-3">
              Observations récentes
            </div>
            <div className="grid grid-cols-4 gap-2">
              {recentBirds.map((bird) => (
                <Link
                  key={bird.id}
                  to="/bird/$birdId"
                  params={{ birdId: bird.id }}
                  className="flex flex-col items-center gap-1"
                >
                  <div className="w-full rounded-[14px] overflow-hidden" style={{ height: 70 }}>
                    <BirdPhoto id={bird.id} color={bird.color} alt={bird.short} style={{ height: 70 }} />
                  </div>
                  <span className="font-body font-bold text-[10px] text-[#26332b] text-center leading-tight">
                    {bird.short}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Milestones */}
        <div>
          <div className="font-display font-bold text-[16px] text-[#26332b] mb-3">Parcours</div>
          <div className="flex flex-col gap-2">
            {MILESTONES.map((m) => {
              const done = collected.length >= m.n
              return (
                <div
                  key={m.n}
                  className="flex items-center gap-3 bg-white rounded-[16px] px-4 py-3"
                  style={{
                    boxShadow: '0 2px 8px rgba(0,0,0,.05)',
                    opacity: done ? 1 : 0.5,
                  }}
                >
                  <span className="text-[24px]">{m.emoji}</span>
                  <div className="flex-1">
                    <div className="font-body font-extrabold text-[13px] text-[#26332b]">{m.label}</div>
                    <div className="font-body text-[11px] text-[#9a8f7a]">{m.n} oiseaux identifiés</div>
                  </div>
                  {done && <span className="text-[#2FA66B] font-bold text-[18px]">✓</span>}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
