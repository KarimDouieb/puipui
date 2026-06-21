import { ScanLine } from '@/components/ScanLine'
import { createFileRoute, useNavigate } from '@tanstack/react-router'

export const Route = createFileRoute('/camera')({
  component: CameraPage,
})

function CameraPage() {
  const navigate = useNavigate()

  return (
    <div className="absolute inset-0 bg-[#0e1a13] flex flex-col">
      {/* Viewfinder */}
      <div className="relative flex-1 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-[80px] opacity-20" style={{ animation: 'floaty 3s ease-in-out infinite' }}>
            🐦
          </div>
        </div>

        {/* Corner guides */}
        {['top-[18%] left-[18%]', 'top-[18%] right-[18%]', 'bottom-[18%] left-[18%]', 'bottom-[18%] right-[18%]'].map((pos, i) => (
          <div key={i} className={`absolute ${pos} w-10 h-10`}>
            <div className="absolute top-0 left-0 w-5 h-[3px] bg-[#7BE3A4] rounded" />
            <div className="absolute top-0 left-0 w-[3px] h-5 bg-[#7BE3A4] rounded" />
            {i === 1 && <><div className="absolute top-0 right-0 w-5 h-[3px] bg-[#7BE3A4] rounded" /><div className="absolute top-0 right-0 w-[3px] h-5 bg-[#7BE3A4] rounded" /></>}
            {i === 2 && <><div className="absolute bottom-0 left-0 w-5 h-[3px] bg-[#7BE3A4] rounded" /><div className="absolute bottom-0 left-0 w-[3px] h-5 bg-[#7BE3A4] rounded" /></>}
            {i === 3 && <><div className="absolute bottom-0 right-0 w-5 h-[3px] bg-[#7BE3A4] rounded" /><div className="absolute bottom-0 right-0 w-[3px] h-5 bg-[#7BE3A4] rounded" /></>}
          </div>
        ))}

        <ScanLine />

        <div className="absolute bottom-8 left-0 right-0 text-center">
          <p className="font-body font-bold text-[14px] text-white/70">
            Cadrez l'oiseau pour l'identifier
          </p>
        </div>
      </div>

      {/* Shutter */}
      <div className="flex items-center justify-center pb-[100px] pt-6">
        <button
          className="w-[76px] h-[76px] rounded-full flex items-center justify-center transition-transform active:scale-95"
          style={{
            background: 'rgba(255,255,255,.15)',
            border: '3px solid rgba(255,255,255,.5)',
            animation: 'pulse-ring 1.5s ease-out infinite',
          }}
          onClick={() => navigate({ to: '/scanning' })}
        >
          <div className="w-[60px] h-[60px] rounded-full bg-white" />
        </button>
      </div>
    </div>
  )
}
