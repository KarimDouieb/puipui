import { useAppStore } from '@/store/useAppStore'
import { useState } from 'react'

const AVATARS = ['🐦', '🦜', '🦉', '🦅', '🐧', '🦚', '🦢', '🐣']

export function OnboardingSheet() {
  const { username, setUsername } = useAppStore()
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState(AVATARS[0]!)
  const [error, setError] = useState(false)

  if (username) return null

  function confirm() {
    const trimmed = name.trim()
    if (!trimmed) { setError(true); return }
    setUsername(`${avatar} ${trimmed}`)
  }

  return (
    <div
      className="absolute inset-0 z-50 flex items-end"
      style={{ background: 'rgba(21,17,12,.55)', backdropFilter: 'blur(4px)' }}
    >
      <div
        className="w-full rounded-t-[28px] bg-[#FBF7EF] px-6 pt-6 pb-10 flex flex-col gap-5"
        style={{ animation: 'sheet-up .35s ease both', boxShadow: '0 -8px 40px rgba(0,0,0,.18)' }}
      >
        <div className="w-10 h-1 bg-[#D9D2C5] rounded-full mx-auto" />

        <div className="text-center">
          <div className="text-[48px] mb-2" style={{ animation: 'floaty 2s ease-in-out infinite' }}>🐦</div>
          <h2 className="font-display font-bold text-[22px] text-[#26332b]">Bienvenue sur PiouPiou !</h2>
          <p className="font-body text-[13px] text-[#9a8f7a] mt-1">Choisis un surnom pour commencer</p>
        </div>

        {/* Avatar picker */}
        <div className="flex justify-center gap-2 flex-wrap">
          {AVATARS.map((a) => (
            <button
              key={a}
              onClick={() => setAvatar(a)}
              className="w-10 h-10 rounded-full text-[22px] flex items-center justify-center transition-transform active:scale-90"
              style={{
                background: avatar === a ? '#2FA66B' : '#F0EBE0',
                transform: avatar === a ? 'scale(1.15)' : 'scale(1)',
              }}
            >
              {a}
            </button>
          ))}
        </div>

        {/* Name input */}
        <div className="flex flex-col gap-1">
          <input
            type="text"
            maxLength={18}
            placeholder="Ton prénom ou surnom…"
            value={name}
            onChange={(e) => { setName(e.target.value); setError(false) }}
            onKeyDown={(e) => e.key === 'Enter' && confirm()}
            className="w-full rounded-[14px] px-4 py-3 font-body font-bold text-[15px] text-[#26332b] outline-none"
            style={{
              background: '#F0EBE0',
              border: error ? '2px solid #F2603C' : '2px solid transparent',
            }}
          />
          {error && (
            <span className="font-body text-[12px] text-[#F2603C] px-1">Entre au moins un caractère !</span>
          )}
        </div>

        <button
          onClick={confirm}
          className="w-full py-4 rounded-[16px] font-body font-extrabold text-[16px] text-white transition-transform active:scale-95"
          style={{ background: 'linear-gradient(135deg,#2FA66B,#268A58)', boxShadow: '0 6px 18px rgba(47,166,107,.4)' }}
        >
          C'est parti ! 🚀
        </button>
      </div>
    </div>
  )
}
