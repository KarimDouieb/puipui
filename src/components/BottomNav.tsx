import { cn } from '@/lib/utils'
import { Link, useLocation } from '@tanstack/react-router'

const NAV_ITEMS = [
  { to: '/', icon: '🐦', label: 'Oiseaux', match: (p: string) => p === '/' || p.startsWith('/bird') },
  { to: '/camera', icon: '📷', label: 'Scanner', match: (p: string) => p === '/camera' || p === '/scanning' || p === '/result' },
  { to: '/badges', icon: '🏅', label: 'Badges', match: (p: string) => p === '/badges' },
  { to: '/map', icon: '🗺️', label: 'Carte', match: (p: string) => p === '/map' },
  { to: '/profil', icon: '🧒', label: 'Profil', match: (p: string) => p === '/profil' },
] as const

export function BottomNav() {
  const { pathname } = useLocation()

  return (
    <nav
      className="absolute bottom-0 left-0 right-0 h-[82px] flex items-center justify-around px-2 z-10"
      style={{
        background: 'linear-gradient(to top, #fff 70%, rgba(255,255,255,0))',
        borderTop: '1px solid rgba(0,0,0,.04)',
      }}
    >
      {NAV_ITEMS.map((item) => {
        const active = item.match(pathname)
        return (
          <Link
            key={item.to}
            to={item.to}
            className="flex flex-col items-center gap-[3px] min-w-[52px] py-2 rounded-2xl transition-all"
          >
            <span className={cn('text-[22px] transition-transform', active && 'scale-110')}>{item.icon}</span>
            <span
              className={cn(
                'font-body font-bold text-[10px] transition-colors',
                active ? 'text-[#2FA66B]' : 'text-[#9a8f7a]'
              )}
            >
              {item.label}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
