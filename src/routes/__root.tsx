import { AppShell } from '@/components/AppShell'
import { OnboardingSheet } from '@/components/OnboardingSheet'
import { createRootRoute, Outlet } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: () => (
    <AppShell>
      <Outlet />
      <OnboardingSheet />
    </AppShell>
  ),
})
