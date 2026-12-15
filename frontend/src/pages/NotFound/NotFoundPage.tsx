import { Link } from 'react-router-dom'
import { Sprout } from 'lucide-react'

export function NotFoundPage() {
  return (
    <section className="grid min-h-[60vh] place-items-center rounded-[2rem] border border-leaf-green/10 bg-white px-6 py-12 text-center shadow-[0_10px_35px_rgba(52,79,59,0.06)]">
      <div className="max-w-md">
        <div className="mx-auto grid size-14 place-items-center rounded-full bg-soft-sage/40 text-forest-green">
          <Sprout size={24} strokeWidth={1.7} aria-hidden="true" />
        </div>
        <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.18em] text-leaf-green">404</p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-dark-text">This page has not sprouted yet</h1>
        <p className="mt-3 text-sm leading-6 text-muted-text">
          The page you are looking for does not exist. Go back to your dashboard to continue your journey.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-forest-green px-5 text-sm font-semibold text-white transition-colors hover:bg-leaf-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green/30"
        >
          Back to home
        </Link>
      </div>
    </section>
  )
}
