import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react'
import { navigation } from '../data/navigation'
import SmartLink from './SmartLink'

function DesktopDropdown({ item }) {
  return (
    <div className="group relative">
      <button
        type="button"
        className="flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-slate-700 transition hover:text-brand-600 focus:text-brand-600 focus:outline-none"
      >
        {item.label}
        <ChevronDown className="size-4 transition group-hover:rotate-180 group-focus-within:rotate-180" />
      </button>
      <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
        <ul className="min-w-60 rounded-2xl border border-gray-100 bg-white p-2 shadow-xl shadow-black/5">
          {item.children.map((child) =>
            child.children ? (
              <li key={child.label} className="group/sub relative">
                <span className="flex cursor-default items-center justify-between rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 hover:text-brand-700">
                  {child.label}
                  <ChevronRight className="size-4" />
                </span>
                <ul className="invisible absolute left-full top-0 ml-2 min-w-56 rounded-2xl border border-gray-100 bg-white p-2 opacity-0 shadow-xl shadow-black/5 transition group-hover/sub:visible group-hover/sub:opacity-100 group-focus-within/sub:visible group-focus-within/sub:opacity-100">
                  {child.children.map((sub) => (
                    <li key={sub.label}>
                      <SmartLink item={sub} className="block rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 hover:text-brand-700" />
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={child.label}>
                <SmartLink item={child} className="block rounded-xl px-3 py-2 text-sm text-slate-700 hover:bg-brand-50 hover:text-brand-700" />
              </li>
            ),
          )}
        </ul>
      </div>
    </div>
  )
}

function MobileGroup({ item, close }) {
  const [open, setOpen] = useState(false)
  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-3 text-left font-medium text-slate-900"
        aria-expanded={open}
      >
        {item.label}
        <ChevronDown className={`size-5 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul className="mb-2 space-y-1 border-l-2 border-brand-100 pl-4">
          {item.children.map((child) =>
            child.children ? (
              <MobileGroup key={child.label} item={child} close={close} />
            ) : (
              <li key={child.label}>
                <SmartLink item={child} onClick={close} className="block py-2 text-sm text-slate-700 hover:text-brand-600" />
              </li>
            ),
          )}
        </ul>
      )}
    </li>
  )
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-slate-200/70 transition-shadow ${scrolled ? 'shadow-sm' : ''}`}
    >
      <nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="shrink-0" aria-label="HRDC home">
          <img src="/images/brand/hrdc-logo.png" alt="HRDC" className="h-11 w-auto" />
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) =>
            item.children ? (
              <DesktopDropdown key={item.label} item={item} />
            ) : item.label === 'Contact Us' ? null : (
              <SmartLink
                key={item.label}
                item={item}
                className={`rounded-full px-3 py-2 text-sm font-medium transition hover:text-brand-600 ${pathname === item.to ? 'text-brand-600' : 'text-slate-700'}`}
              />
            ),
          )}
        </div>

        <Link
          to="/contact-us"
          className="hidden rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-slate-800 lg:inline-flex"
        >
          Contact Us
        </Link>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-900 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close Menu' : 'Open Menu'}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-gray-100 bg-white px-4 pb-6 lg:hidden">
          <ul className="divide-y divide-gray-100">
            {navigation.map((item) =>
              item.children ? (
                <MobileGroup key={item.label} item={item} close={() => setMobileOpen(false)} />
              ) : (
                <li key={item.label}>
                  <SmartLink item={item} onClick={() => setMobileOpen(false)} className="block py-3 font-medium text-slate-900 hover:text-brand-600" />
                </li>
              ),
            )}
          </ul>
        </div>
      )}
    </header>
  )
}
