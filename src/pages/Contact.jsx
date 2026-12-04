import { Mail, MapPin, Phone } from 'lucide-react'
import FacebookIcon from '../components/FacebookIcon'
import PageHeader from '../components/PageHeader'
import { FadeUp, Section } from '../components/Section'
import { address, contacts, social } from '../data/site'

// The contact form is left out until the client confirms how messages should be received.
// The live site's form fields, for when it is added: Your Name (required), Your Email (required), Subject, Your Message.

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact Us" />
      <Section className="bg-surface">
        <h2 className="mb-12 text-center font-serif-display text-4xl text-slate-900 md:text-6xl">
          GET IN TOUCH <span className="italic text-brand-700">With Us</span>
        </h2>

        <FadeUp>
          <div className="mx-auto mb-8 flex max-w-3xl items-start gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-900">
              <MapPin className="size-5" />
            </span>
            <div>
              <span className="block text-xs font-semibold uppercase text-slate-500">Address</span>
              <p className="mt-1 text-base font-bold text-slate-900">{address}</p>
            </div>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {contacts.map((c, i) => (
            <FadeUp key={c.email} delay={i * 0.1} className="h-full">
              <div className="h-full space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-slate-300 hover:shadow-md">
                <p className="text-lg font-bold text-slate-900">{c.name}</p>
                <a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`} className="flex items-center gap-2 text-sm text-slate-700 hover:text-brand-600">
                  <Phone className="size-4" /> {c.phone}
                </a>
                <a href={`mailto:${c.email}`} className="flex items-center gap-2 break-all text-sm text-slate-700 hover:text-brand-600">
                  <Mail className="size-4 shrink-0" /> {c.email}
                </a>
              </div>
            </FadeUp>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={social.facebook}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
          >
            <FacebookIcon className="size-4" /> Facebook
          </a>
        </div>
      </Section>
    </>
  )
}
