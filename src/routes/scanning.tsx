import { ScanLine } from '@/components/ScanLine'
import { BIRDS } from '@/data/birds'
import { useAppStore } from '@/store/useAppStore'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/scanning')({
  component: ScanningPage,
})

const SCAN_STEPS = [
  'Détection du sujet…',
  'Analyse du plumage…',
  'Comparaison avec la base…',
  'Résultat trouvé !',
]

function ScanningPage() {
  const navigate = useNavigate()
  const { setScanResult } = useAppStore()
  const [step, setStep] = useState(0)

  useEffect(() => {
    const timers = SCAN_STEPS.map((_, i) =>
      setTimeout(() => setStep(i), i * 700)
    )
    const done = setTimeout(() => {
      const randomBird = BIRDS[Math.floor(Math.random() * BIRDS.length)]!
      setScanResult(randomBird.id)
      navigate({ to: '/result' })
    }, SCAN_STEPS.length * 700 + 300)

    return () => { timers.forEach(clearTimeout); clearTimeout(done) }
  }, [navigate, setScanResult])

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center"
      style={{ background: 'linear-gradient(160deg,#1a3d2a,#0e1a13)' }}>
      <div className="relative w-[200px] h-[200px] mb-10">
        <div className="absolute inset-0 rounded-full border-2 border-[#7BE3A4]/30"
          style={{ animation: 'spin 2s linear infinite' }} />
        <div className="absolute inset-4 rounded-full border border-[#7BE3A4]/20"
          style={{ animation: 'spin 1.4s linear infinite reverse' }} />
        <div className="absolute inset-0 flex items-center justify-center text-[70px]"
          style={{ animation: 'floaty 2s ease-in-out infinite' }}>
          🐦
        </div>
        <ScanLine />
      </div>

      <div className="flex flex-col items-center gap-3">
        {SCAN_STEPS.map((s, i) => (
          <div key={s}
            className="font-body font-bold text-[14px] transition-all duration-300"
            style={{
              color: i <= step ? '#7BE3A4' : 'rgba(255,255,255,.25)',
              transform: i === step ? 'scale(1.05)' : 'scale(1)',
            }}>
            {i < step ? '✓ ' : i === step ? '› ' : '  '}{s}
          </div>
        ))}
      </div>
    </div>
  )
}
