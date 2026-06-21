import { LOCALITIES } from '@/data/birds'
import { useAppStore } from '@/store/useAppStore'

interface LocalitySheetProps {
  open: boolean
  onClose: () => void
}

export function LocalitySheet({ open, onClose }: LocalitySheetProps) {
  const { locality, setLocality } = useAppStore()

  if (!open) return null

  return (
    <>
      <div
        className="absolute inset-0 bg-black/30 z-20"
        onClick={onClose}
      />
      <div
        className="absolute bottom-0 left-0 right-0 bg-[#FBF7EF] rounded-t-[30px] z-30 pb-8"
        style={{ animation: 'sheet-up .28s ease' }}
      >
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-10 h-1 rounded bg-[#D6CEBD]" />
        </div>
        <div className="font-display font-bold text-[18px] text-[#26332b] px-6 pb-4">
          Choisir une localité
        </div>
        <div className="px-4 flex flex-col gap-2">
          {LOCALITIES.map((loc) => (
            <button
              key={loc}
              className="w-full text-left font-body font-bold text-[15px] px-5 py-4 rounded-[16px] transition-colors"
              style={{
                background: loc === locality ? '#2FA66B' : '#fff',
                color: loc === locality ? '#fff' : '#26332b',
                boxShadow: '0 2px 8px rgba(0,0,0,.06)',
              }}
              onClick={() => { setLocality(loc); onClose() }}
            >
              {loc === locality ? '📍 ' : ''}{loc}
            </button>
          ))}
        </div>
      </div>
    </>
  )
}
