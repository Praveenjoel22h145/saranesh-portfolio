import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'hero', label: 'Hero' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'UI/UX Projects' },
  { id: 'graphics', label: 'Graphic Design' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]

/**
 * Sticky floating pill navigation bar matching the exact order of page sections.
 */
export default function Navbar({ onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLinkClick = (e, id) => {
    e.preventDefault()
    setMobileOpen(false)
    if (onNavigate) {
      onNavigate(id)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-[#7FA8FF]/35 bg-white/85 px-4 py-2.5 shadow-[0_12px_32px_-14px_rgba(11,31,92,0.18)] backdrop-blur-md sm:px-6">
        {/* Monogram S + brand name */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="flex items-center gap-2.5 text-[#0B1F5C] no-underline"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#1E4FD8] to-[#0B1F5C] text-base font-extrabold text-white shadow-sm">
            S
          </span>
          <span className="font-script text-2xl font-bold leading-none text-[#1E4FD8]">
            Saranesh
          </span>
        </a>

        {/* Desktop navigation links in exact section order */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleLinkClick(e, item.id)}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-[#3B4A7A] transition-colors hover:bg-[#EAF1FF] hover:text-[#1E4FD8]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Quick CTA + Mobile toggle */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden rounded-full bg-[#1E4FD8] px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_20px_-8px_rgba(30,79,216,0.55)] transition hover:bg-[#0B1F5C] sm:inline-flex"
          >
            Hire Me
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF1FF] text-[#0B1F5C] transition hover:bg-[#DCE8FF] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            aria-label="Mobile navigation"
            className="mx-auto mt-2.5 max-w-6xl rounded-3xl border border-[#7FA8FF]/35 bg-white/95 p-4 shadow-xl backdrop-blur-md lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className="rounded-2xl bg-[#EAF1FF]/70 px-3.5 py-2.5 text-center text-sm font-semibold text-[#0B1F5C] transition hover:bg-[#1E4FD8] hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
