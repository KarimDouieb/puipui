import { BirdPhoto } from '@/components/BirdPhoto'
import { getBird } from '@/data/birds'
import { useAppStore } from '@/store/useAppStore'
import { generateClient } from 'aws-amplify/data'
import { Schema } from '../../amplify/data/resource'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useEffect } from 'react'

export const Route = createFileRoute('/result')({
  component: ResultPage,
})

const client = generateClient<Schema>()

const CONFETTI_PIECES = Array.from({ length: 12 }, (_, i) => ({
  left: `${8 + i * 7.5}%`,
  color: ['#F7C948', '#2FA66B', '#F2603C', '#3DA5E8', '#E9A82F'][i % 5]!,
  delay: `${(i * 0.18).toFixed(2)}s`,
  duration: `${2.2 + (i % 4) * 0.4}s`,
  size: 8 + (i % 4) * 3,
  round: i % 3 === 0,
}))

function ResultPage() {
  const navigate = useNavigate()
  const { scanResult, addToCollection, userId, username, locality } = useAppStore()
  const bird = getBird(scanResult ?? 'rougegorge')

  useEffect(() => {
    if (!scanResult) return
    addToCollection(scanResult)
    client.models.Capture.create({
      userId,
      username: username || 'Anonyme',
      birdId: scanResult,
      locality,
      capturedAt: new Date().toISOString(),
    }).catch(console.error)
  }, [scanResult]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div
      className="absolute inset-0 overflow-hidden flex flex-col"
      style={{ background: `linear-gradient(160deg, ${bird.color}, ${bird.color}dd)` }}
    >
      {/* Confetti */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {CONFETTI_PIECES.map((p) => (
          <div
            key={p.left}
            className="absolute top-0"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              background: p.color,
              borderRadius: p.round ? '50%' : 2,
              animation: `confetti-fall ${p.duration} linear infinite ${p.delay}`,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 flex flex-col items-center px-7 pt-20 text-center">
        <div className="font-body font-black text-[13px] tracking-[.18em] text-white/80 uppercase">
          ✨ Nouveau badge !
        </div>
        <h2 className="font-display font-bold text-[30px] text-white mt-2 mb-[2px]">
          C'est un {bird.name} !
        </h2>
        <p className="font-body font-bold text-[14px] text-white/85 mb-7">
          Identifié avec 96% de certitude
        </p>

        {/* Result card */}
        <div
          className="w-[230px] rounded-[24px] p-[11px]"
          style={{
            background: 'linear-gradient(150deg,#F7C948,#E9A82F)',
            boxShadow: '0 18px 40px rgba(0,0,0,.28)',
            animation: 'pop-in .5s ease both',
          }}
        >
          <div className="bg-[#fffdf7] rounded-[17px] p-[11px]">
            <div className="rounded-[13px] overflow-hidden border-[3px] border-[#F1E4BE]">
              <BirdPhoto id={bird.id} color={bird.color} alt={`photo · ${bird.short}`} style={{ height: 150 }} />
            </div>
            <div className="font-display font-bold text-[18px] text-[#26332b] mt-[9px] mx-[2px]">
              {bird.name}
            </div>
            <div className="flex justify-between items-center mt-1 mx-[2px]">
              <span className="font-body italic font-bold text-[11px] text-[#9a8f7a]">{bird.sci}</span>
              <span className="font-display font-semibold text-[13px] text-[#C9A227]">№{bird.num}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6 w-full max-w-[280px]">
          <Link
            to="/bird/$birdId"
            params={{ birdId: bird.id }}
            className="flex-1 font-body font-extrabold text-[14px] py-3 rounded-[16px] text-center"
            style={{ background: 'rgba(255,255,255,.25)', color: '#fff' }}
          >
            Voir la fiche
          </Link>
          <button
            className="flex-1 font-body font-extrabold text-[14px] py-3 rounded-[16px]"
            style={{ background: '#fff', color: bird.color }}
            onClick={() => navigate({ to: '/camera' })}
          >
            Scanner encore
          </button>
        </div>
      </div>
    </div>
  )
}
