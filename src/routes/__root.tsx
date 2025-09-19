import { MantineProvider } from '@mantine/core'
import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'
import '@mantine/core/styles.css';

const RootLayout = () => (
  <MantineProvider>
    <div className="p-2 flex gap-2">
      <Link to="/" className="[&.active]:font-bold">
        Home
      </Link>{' '}
      <Link to="/form" className="[&.active]:font-bold">
        Form
      </Link>
    </div>
    <hr />
    <Outlet />
    <TanStackRouterDevtools />
  </MantineProvider>

)

export const Route = createRootRoute({ component: RootLayout, staticData: { customData: "" } })

