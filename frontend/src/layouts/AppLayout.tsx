import { Outlet } from 'react-router-dom'
import { BottomNav } from '../components/layout/BottomNav'
import { Header } from '../components/layout/Header'
import { Sidebar } from '../components/layout/Sidebar'

export function AppLayout() {
  return (
    <div className="min-h-svh bg-warm-ivory text-dark-text">
      <Sidebar />
      <main className="min-h-svh pb-24 lg:ml-72 lg:pb-0">
        <div className="mx-auto max-w-295 px-5 py-5 sm:px-8 lg:px-10 lg:py-8">
          <Header />
          <Outlet />
        </div>
      </main>
      <BottomNav />
    </div>
  )
}
