import { BIRDS } from '@/data/birds'
import { useAppStore } from '@/store/useAppStore'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/map')({
  component: MapPage,
})

const MAP_PINS = [
  { top: '38%', left: '45%', id: 'merle' },
  { top: '52%', left: '30%', id: 'mesange' },
  { top: '44%', left: '62%', id: 'rougegorge' },
  { top: '60%', left: '50%', id: 'pinson' },
  { top: '35%', left: '70%', id: 'moineau' },
  { top: '65%', left: '35%', id: 'pie' },
]

function MapPage() {
  const { collected, locality } = useAppStore()

  return (
    <div className="absolute inset-0 bg-[#FBF7EF] flex flex-col">
      {/* Header */}
      <div className="px-5 pt-14 pb-4">
        <div className="font-display font-bold text-[22px] text-[#26332b]">Carte des observations</div>
        <div className="font-body font-bold text-[13px] text-[#9a8f7a] mt-1">📍 {locality}</div>
      </div>

      {/* Map area */}
      <div className="flex-1 mx-4 mb-[100px] rounded-[24px] overflow-hidden relative"
        style={{
          background: 'linear-gradient(135deg, #c8e6c9 0%, #a5d6a7 30%, #81c784 50%, #c8e6c9 70%, #dcedc8 100%)',
          boxShadow: '0 8px 24px rgba(0,0,0,.12)',
        }}>
        {/* Roads */}
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,50 Q25,45 50,50 T100,50" stroke="#fff" strokeWidth="2" fill="none" />
          <path d="M50,0 Q45,25 50,50 T50,100" stroke="#fff" strokeWidth="2" fill="none" />
          <path d="M0,25 Q35,30 60,40 T100,30" stroke="#fff" strokeWidth="1" fill="none" />
        </svg>

        {/* Grid */}
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.15) 1px, transparent 1px)', backgroundSize: '20% 20%' }} />

        {/* Pins */}
        {MAP_PINS.map((pin) => {
          const bird = BIRDS.find((b) => b.id === pin.id)
          if (!bird) return null
          const isCollected = collected.includes(bird.id)
          return (
            <div
              key={pin.id}
              className="absolute flex flex-col items-center"
              style={{ top: pin.top, left: pin.left, transform: 'translate(-50%,-100%)' }}
            >
              <div
                className="w-10 h-10 rounded-full border-2 border-white overflow-hidden flex items-center justify-center"
                style={{
                  background: isCollected ? bird.color : '#9a8f7a',
                  boxShadow: '0 3px 8px rgba(0,0,0,.25)',
                  filter: isCollected ? 'none' : 'grayscale(100%)',
                }}
              >
                <img src={`/imgs/${bird.id}.jpg`} alt={bird.short}
                  className="w-full h-full object-cover opacity-80" />
              </div>
              <div className="w-[2px] h-2 bg-[#26332b]/60 mt-[-1px]" />
            </div>
          )
        })}

        {/* Center marker */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-3 h-3 rounded-full bg-[#2FA66B] border-2 border-white"
            style={{ boxShadow: '0 0 0 6px rgba(47,166,107,.2)' }} />
        </div>
      </div>
    </div>
  )
}
