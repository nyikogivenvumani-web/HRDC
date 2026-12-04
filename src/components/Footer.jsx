import { Mail, MapPin, Phone, ThumbsUp } from 'lucide-react'
import { footerLinks, navigation } from '../data/navigation'
import { address, contacts, copyright, social } from '../data/site'
import SmartLink from './SmartLink'

export default function Footer() {
  const quickLinks = navigation.flatMap((item) => (item.children ? item.children.filter((c) => c.to) : [item]))

  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <img src="/images/brand/footer-logo.png" alt="HRDC" className="h-12 w-auto" />
          <a
            href={social.facebook}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-600"
          >
            {/* lucide has no brand logos, so a "like" icon plus the word Facebook */}
            <ThumbsUp className="size-4" /> Facebook
          </a>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((item) => (
              <li key={item.label}>
                <SmartLink item={item} className="transition hover:text-accent-400" />
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Contact Us</h3>
          <p className="mb-5 flex gap-3 text-sm">
            <MapPin className="mt-0.5 size-4 shrink-0 text-accent-400" />
            {address}
          </p>
          <ul className="grid gap-4 text-sm sm:grid-cols-2">
            {contacts.map((c) => (
              <li key={c.email}>
                <p className="font-medium text-white">{c.name}</p>
                <a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`} className="mt-1 flex items-center gap-2 hover:text-accent-400">
                  <Phone className="size-3.5" /> {c.phone}
                </a>
                <a href={`mailto:${c.email}`} className="flex items-center gap-2 hover:text-accent-400">
                  <Mail className="size-3.5" /> {c.email}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs sm:flex-row">
          <p>{copyright}</p>
          <ul className="flex flex-wrap gap-6">
            {footerLinks.map((l) => (
              <li key={l.label}>
                <SmartLink item={l} className="hover:text-accent-400" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
