import { Outlet, createRootRoute } from '@tanstack/react-router'
import { AppProvider } from '../lib/store'
import '../styles.css'

export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  return (
    <AppProvider>
      <Outlet />
    </AppProvider>
  )
}
