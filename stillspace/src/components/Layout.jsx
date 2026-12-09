import { useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Overview', icon: 'dashboard' },
  { to: '/my-journal', label: 'My Journal', icon: 'menu_book' },
  { to: '/mood-tracker', label: 'Mood Tracker', icon: 'mood' },
  { to: '/habits', label: 'Habits', icon: 'check_circle' },
  { to: '/wellness', label: 'Wellness', icon: 'spa' },
  { to: '/insights', label: 'Insights', icon: 'insights' },
  { to: '/settings', label: 'Settings', icon: 'settings' },
]

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const location = useLocation()

  return (
    <div className="min-h-screen flex bg-light-background text-light-on-surface">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-light-on-surface/20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-60 shrink-0 -translate-x-full flex-col justify-between border-r border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg transition-transform duration-surface-enter ease-surface-enter lg:static lg:translate-x-0 min-h-screen ${
          sidebarOpen ? 'translate-x-0' : ''
        }`}
      >
        <div className="flex flex-col gap-gutter-xl">
          {/* Brand */}
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-md"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-light-primary text-light-on-primary">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M12 3C7.5 3 4 6.8 4 11.5C4 16.2 7.5 21 12 21C16.5 21 20 16.2 20 11.5C20 6.8 16.5 3 12 3Z" stroke="currentColor" stroke-width="1.75"></path>
                  <path d="M12 7.5C10 9.5 10 13.5 12 16.5C14 13.5 14 9.5 12 7.5Z" fill="currentColor" opacity="0.85"></path>
                </svg>
              </span>
              <div className="flex flex-col">
                <span className="font-headline text-headline-sm text-light-on-surface">Stillspace</span>
                <span className="font-body text-label-sm text-light-on-surface-variant">Personal sanctuary</span>
              </div>
            </Link>
            <button
              type="button"
              aria-label="Close navigation"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-light-on-surface-variant hover:bg-light-surface-container-low lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">close</span>
            </button>
          </div>

          {/* Primary Navigation */}
          <nav aria-label="Primary" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.to
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-3 rounded-md px-3 py-2.5 font-label text-label-lg transition-colors duration-state-change ${
                    isActive
                      ? 'bg-light-primary/10 text-light-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface'
                  }`}
                >
                  <span
                    className="material-symbols-outlined text-[20px]"
                    style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>
        </div>

        {/* User Profile Footer */}
        <div className="border-t border-light-outline-variant pt-gutter-md flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="https://lh3.googleusercontent.com/aida/ALJJyrCAcO_k6mMrXuJCrC1pIMk-fJ44sVwRunRqz7l1WkajYJER5KvJl16oaWe-Iqp5lUVeqdY2oWxw0xPHR4Ygh5RD83pU318dSdQSwkTKlXQZvlN_DrBtN2rloJ_fJGcpP6rO24eifioBQHl-FJW6ExMFEMSjwalD_B11t2at6sJtq_tNnJm08hEvGrFOuMKr_64Zf0asxe5I2hHnXTf_Lp1zvpkhGm8yR8RrkltQByDF_2cx3w"
              alt="Alex Rivera"
              className="h-9 w-9 shrink-0 rounded-full object-cover border border-light-outline-variant"
            />
            <div className="flex flex-col min-w-0">
              <span className="font-title text-label-lg text-light-on-surface truncate">Alex Rivera</span>
              <span className="font-body text-label-sm text-light-on-surface-variant truncate">Private space</span>
            </div>
          </div>
          <Link
            to="/settings"
            aria-label="Account settings"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-light-on-surface-variant transition-colors duration-state-change hover:bg-light-surface-container-low hover:text-light-on-surface"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">settings</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-20 flex items-center justify-between gap-gutter-md border-b border-light-outline-variant bg-light-surface/95 px-gutter-md py-3.5 lg:px-gutter-xl">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open navigation"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">menu</span>
            </button>
            <div className="flex flex-col">
              <span className="font-title text-title-md text-light-on-surface">Good morning!</span>
              <span className="font-body text-body-sm text-light-on-surface-variant">Monday, December 7</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <label className="relative hidden md:flex items-center">
              <span className="material-symbols-outlined pointer-events-none absolute left-3 text-[18px] text-light-on-surface-variant" aria-hidden="true">search</span>
              <input
                type="search"
                placeholder="Search reflections or habits..."
                className="w-64 rounded-md border border-light-outline-variant bg-light-surface-container-lowest py-2 pl-9 pr-3 text-body-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-2 focus:ring-light-primary/20"
              />
            </label>
            <button
              type="button"
              aria-label="Notifications"
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant transition-colors duration-state-change hover:bg-light-surface-container-low hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">notifications</span>
              <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-light-primary"></span>
            </button>
            <Link
              to="/settings"
              className="inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest py-1 pl-1 pr-3 transition-colors duration-state-change hover:bg-light-surface-container-low"
            >
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrCAcO_k6mMrXuJCrC1pIMk-fJ44sVwRunRqz7l1WkajYJER5KvJl16oaWe-Iqp5lUVeqdY2oWxw0xPHR4Ygh5RD83pU318dSdQSwkTKlXQZvlN_DrBtN2rloJ_fJGcpP6rO24eifioBQHl-FJW6ExMFEMSjwalD_B11t2at6sJtq_tNnJm08hEvGrFOuMKr_64Zf0asxe5I2hHnXTf_Lp1zvpkhGm8yR8RrkltQByDF_2cx3w"
                alt="Alex Rivera"
                className="h-7 w-7 rounded-full object-cover"
              />
              <span className="hidden sm:inline font-label text-label-md text-light-on-surface">Alex</span>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-6xl flex-1 p-gutter-md lg:p-gutter-xl flex flex-col gap-gutter-lg">
          <Outlet />
        </main>
      </div>
    </div>
  )
}