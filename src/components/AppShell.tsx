import { useLocation } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { BottomNav } from './BottomNav'

const ACCENT: Record<string, string> = {
  '/': '47,166,107',
  '/bird': '233,168,47',
  '/camera': '242,96,60',
  '/scanning': '123,227,164',
  '/result': '47,166,107',
  '/badges': '242,96,60',
  '/map': '47,166,107',
  '/profil': '61,165,232',
}

function getAccent(pathname: string): string {
  if (pathname.startsWith('/bird')) return ACCENT['/bird']!
  return ACCENT[pathname] ?? ACCENT['/']!
}

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const { pathname } = useLocation()
  const rgb = getAccent(pathname)

  return (
    <div
      className="min-h-screen flex items-center justify-center p-9 transition-all duration-500"
      style={{
        background: `radial-gradient(ellipse at 50% -10%, rgba(${rgb},.18), rgba(${rgb},.06) 55%, #d6ded8)`,
      }}
    >
      <div
        className="relative flex-shrink-0"
        style={{
          width: 390,
          height: 844,
          background: '#15110c',
          borderRadius: 52,
          padding: 13,
          boxShadow: '0 30px 70px rgba(40,50,42,.35)',
        }}
      >
        <div
          className="relative w-full h-full overflow-hidden"
          style={{ background: '#FBF7EF', borderRadius: 40 }}
        >
          {children}
          <BottomNav />
        </div>
      </div>
    </div>
  )
}
