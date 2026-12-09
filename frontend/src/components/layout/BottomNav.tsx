import { NavLink } from 'react-router-dom'
import { Activity, BookHeart, House, Smile, Sprout, UserRound } from 'lucide-react'

const navigation = [
  { to: '/', label: 'Home', icon: House, end: true },
  { to: '/journal', label: 'Journal', icon: BookHeart },
  { to: '/mood', label: 'Mood', icon: Smile },
  { to: '/habits', label: 'Habits', icon: Activity },
  { to: '/growth', label: 'Growth', icon: Sprout },
  { to: '/profile', label: 'Profile', icon: UserRound },
]

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-forest-green/[0.07] bg-white/95 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden" aria-label="Mobile navigation">
      <div className="mx-auto grid max-w-lg grid-cols-6">
        {navigation.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => `relative flex min-w-0 flex-col items-center gap-1 px-1 py-3 text-[10px] font-medium transition-colors ${isActive ? 'text-forest-green' : 'text-dark-text/45'}`}>
            {({ isActive }) => <>{isActive && <span className="absolute top-1 size-1 rounded-full bg-soft-sage" />}<Icon size={20} strokeWidth={isActive ? 2 : 1.7} aria-hidden="true" /><span className="truncate">{label}</span></>}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
