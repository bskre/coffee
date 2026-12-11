import { createRootRoute, createRoute, createRouter, Outlet } from '@tanstack/react-router'
import { Layout } from '@/components/layout'
import { Warp } from '@/pages/warp'
import { Menu } from '@/pages/menu'
import { Orders } from './pages/orders'
import { MyOrders } from './pages/my-order'

const rootRoute = createRootRoute({
  component: Outlet,
})

const warpRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Warp,
})

const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'layout',
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
})

const menuRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: '/menu',
  component: Menu,
})

const ordersRoute = createRoute({
  getParentRoute: () => layoutRoute, 
  path: '/orders',
  component: Orders,
})

const usersRoute = createRoute({
  getParentRoute: () => layoutRoute, 
  path: '/my-order',
  component: MyOrders,
})

const routeTree = rootRoute.addChildren([
  warpRoute,
  layoutRoute.addChildren([menuRoute, ordersRoute, usersRoute]),
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}