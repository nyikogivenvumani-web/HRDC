import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight, Download, FileSpreadsheet, FileText, Folder, Mail, MapPin, Phone, Presentation, ThumbsUp } from 'lucide-react'
import ContactForm from '../components/ContactForm'
import Gallery from '../components/Gallery'
import { Card, Container, FadeUp, Section, SectionHeading } from '../components/Section'
import { conferences } from '../data/conferences'

// One page per conference / summit. Each was a small separate website on the old site
// (Home, About, Documents, Gallery, Contact); here they are sections of one page.
// Old sub-page links (/summit2014/gallery/, /generic/3rdHRDCSummit/?p=gallery) open the matching section.

// Fields of the form on the live 3rd / 5th Summit contact pages.
const SUMMIT_FORM_FIELDS = [
  { name: 'name', label: 'Name', required: true },
  { name: 'phone', label: 'Cell/Tel', type: 'tel', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true, wide: true },
  { name: 'message', label: 'Message', textarea: true, required: true },
]

const SECTION_ALIASES = { about: 'about', home: 'about', documents: 'documents', blog: 'documents', gallery: 'gallery', contact: 'contact' }

export default function ConferencePage({ conferenceKey }) {
  const c = conferences.find((x) => x.key === conferenceKey)
  const { pathname, search } = useLocation()

  const sections = [
    { id: 'about', label: 'About' },
    { id: 'documents', label: 'Documents' },
    c.gallery.length > 0 && { id: 'gallery', label: 'Gallery' },
    c.contact && { id: 'contact', label: 'Contact' },
  ].filter(Boolean)

  // Jump to the section an old sub-page link pointed at.
  useEffect(() => {
    const p = new URLSearchParams(search).get('p')
    const last = pathname.replace(/\/+$/, '').split('/').pop().toLowerCase()
    const target = SECTION_ALIASES[p] ?? SECTION_ALIASES[last]
    if (target && target !== 'about') {
      const t = setTimeout(() => document.getElementById(target)?.scrollIntoView(), 150)
      return () => clearTimeout(t)
    }
  }, [pathname, search])

  const isSummit = c.key !== 'worker-education'

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-linear-to-b from-brand-50 via-surface to-white pb-14 pt-16 md:pb-20 md:pt-20">
        <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-accent-300/20 blur-3xl" />
        <Container className="relative">
          <nav className="mb-6 flex flex-wrap items-center gap-1 text-xs font-medium text-slate-500" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-slate-900">Home</Link>
            <ChevronRight className="size-3.5" />
            <span>Conference</span>
            {isSummit && (
              <>
                <ChevronRight className="size-3.5" />
                <span>Summit</span>
              </>
            )}
            <ChevronRight className="size-3.5" />
            <span className="text-slate-900">{c.menu}</span>
          </nav>

          <div className={`grid grid-cols-1 items-center gap-10 ${c.hero ? 'lg:grid-cols-2' : ''}`}>
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="font-serif-display text-5xl leading-[1.05] tracking-tight text-slate-900 md:text-6xl"
              >
                {c.title}
              </motion.h1>
              <p className="mt-4 text-lg text-slate-600">{c.tagline}</p>
            </div>
            {c.hero && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
                <img
                  src={c.hero}
                  alt={c.title}
                  className={`w-full rounded-3xl border border-slate-200 shadow-xl ${c.heroIsPoster ? 'bg-white object-contain' : 'aspect-[16/10] object-cover'}`}
                />
              </motion.div>
            )}
          </div>
        </Container>
      </section>

      {/* Section tabs */}
      <div className="sticky top-20 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur-md">
        <Container>
          <nav className="-mx-1 flex gap-1 overflow-x-auto py-3" aria-label={`${c.title} sections`}>
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`} className="shrink-0 rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900">
                {s.label}
              </a>
            ))}
          </nav>
        </Container>
      </div>

      {/* About */}
      <Section id="about" className="scroll-mt-36 bg-white">
        <div className="max-w-3xl space-y-5">
          {c.heading && <h2 className="font-serif-display text-4xl tracking-tight text-slate-900 md:text-5xl">{c.heading}</h2>}
          {c.about.map((p) => (
            <p key={p} className="text-lg leading-relaxed text-slate-600">{p}</p>
          ))}
        </div>
        {c.background?.length > 0 && (
          <FadeUp className="mt-12">
            <Card className="bg-surface">
              {c.backgroundTitle && <h3 className="mb-4 font-serif-display text-3xl text-slate-900">{c.backgroundTitle}</h3>}
              <div className="space-y-4">
                {c.background.map((p) => (
                  <p key={p} className="leading-relaxed text-slate-600">{p}</p>
                ))}
              </div>
            </Card>
          </FadeUp>
        )}
      </Section>

      {/* Documents */}
      <Section id="documents" className="scroll-mt-36 bg-surface">
        <SectionHeading title={c.documentsTitle ?? 'Documents'} intro={c.documentsIntro} />
        <div className="mt-12">
          {c.documents.groups && <DocumentGroups groups={c.documents.groups} />}
          {c.documents.tree && <FolderTree node={c.documents.tree} />}
        </div>
      </Section>

      {/* Gallery */}
      {c.gallery.length > 0 && (
        <Section id="gallery" className="scroll-mt-36 bg-white">
          <SectionHeading title="Gallery" />
          <div className="mt-12">
            <Gallery photos={c.gallery} title={c.title} />
          </div>
        </Section>
      )}

      {/* Contact */}
      {c.contact && (
        <Section id="contact" className="scroll-mt-36 bg-surface">
          <SectionHeading title="Contact" />
          <div className={`mt-12 grid grid-cols-1 gap-6 ${c.contact.map ? 'lg:grid-cols-2' : ''}`}>
            <Card>
              <div className="space-y-2">
                {c.contact.text.map((t) => (
                  <p key={t} className="text-slate-600">{t}</p>
                ))}
              </div>
              <ul className="mt-6 space-y-4 text-slate-700">
                <ContactRow icon={MapPin}>{c.contact.address}</ContactRow>
                {c.contact.emails.map((e) => (
                  <ContactRow key={e} icon={Mail}>
                    <a href={`mailto:${e}`} className="hover:text-brand-600">{e}</a>
                  </ContactRow>
                ))}
                {c.contact.phones.map((p) => (
                  <ContactRow key={p} icon={Phone}>
                    <a href={`tel:${p.replace(/[^\d+]/g, '').replace('+270', '+27')}`} className="hover:text-brand-600">{p}</a>
                  </ContactRow>
                ))}
              </ul>
              {c.contact.social.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-2">
                  {c.contact.social.map((s) => (
                    <a
                      key={s.href}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      {s.label === 'Facebook' && <ThumbsUp className="size-4" />} {s.label}
                    </a>
                  ))}
                </div>
              )}
            </Card>
            {c.contact.map && (
              <div className="min-h-80 overflow-hidden rounded-3xl border border-slate-200 bg-white">
                <iframe title="Map: Human Resource Development Council of South Africa" src={c.contact.map} className="size-full min-h-80" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            )}
          </div>
          {c.contact.form && (
            <FadeUp className="mt-6">
              <Card>
                <h3 className="font-serif-display text-3xl text-slate-900">{c.contact.form.heading}</h3>
                <p className="mt-2 text-slate-600">{c.contact.form.text}</p>
                <p className="mb-6 mt-6 font-semibold text-slate-900">{c.contact.form.title}</p>
                <ContactForm fields={SUMMIT_FORM_FIELDS} submitLabel="submit" formName={`${c.title} contact form`} />
              </Card>
            </FadeUp>
          )}
        </Section>
      )}
    </>
  )
}

function ContactRow({ icon: Icon, children }) {
  return (
    <li className="flex items-start gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
        <Icon className="size-4" />
      </span>
      <span className="pt-1.5">{children}</span>
    </li>
  )
}

// ---------------------------------------------------------------- documents

const ext = (href) => decodeURIComponent(href).split('?')[0].split('.').pop().toLowerCase()
function FileIcon({ type }) {
  if (type.startsWith('ppt')) return <Presentation className="size-5" />
  if (type.startsWith('xls')) return <FileSpreadsheet className="size-5" />
  return <FileText className="size-5" />
}

function FileRow({ file }) {
  const type = ext(file.href)
  return (
    <li>
      <a
        href={file.href}
        target="_blank"
        rel="noreferrer"
        className="group flex items-center gap-4 rounded-2xl px-3 py-3 transition hover:bg-surface"
      >
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
          <FileIcon type={type} />
        </span>
        <span className="min-w-0 flex-1 break-words text-sm font-medium text-slate-800 group-hover:text-brand-700">{file.name}</span>
        <span className="hidden shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold uppercase text-slate-500 sm:inline">{type}</span>
        <Download className="size-4 shrink-0 text-slate-400 group-hover:text-brand-600" />
      </a>
    </li>
  )
}

function DocumentGroups({ groups }) {
  return (
    <div className="space-y-6">
      {groups.map((g, i) => (
        <FadeUp key={g.title || i}>
          <Card className="h-full">
            {g.title && (
              <div className="mb-4 flex items-start justify-between gap-4">
                <h3 className="font-serif-display text-3xl text-slate-900">{g.title}</h3>
                <span className="mt-2 shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {g.files.length} {g.files.length === 1 ? 'file' : 'files'}
                </span>
              </div>
            )}
            {g.text.map((t) => (
              <p key={t} className="mb-2 text-slate-600">{t}</p>
            ))}
            <ul className={`-mx-3 mt-2 ${g.files.length > 2 ? 'grid grid-cols-1 md:grid-cols-2' : ''}`}>
              {g.files.map((f) => (
                <FileRow key={f.href} file={f} />
              ))}
            </ul>
          </Card>
        </FadeUp>
      ))}
    </div>
  )
}

const countFiles = (n) => n.files.length + n.folders.reduce((s, f) => s + countFiles(f), 0)

// Folders as on the live 5th Summit page (Day → Session → Commission), opened and closed in place.
function FolderTree({ node }) {
  return (
    <div className="space-y-4">
      {node.folders.map((f, i) => (
        <FadeUp key={f.name} delay={i * 0.05}>
          <FolderBlock folder={f} top />
        </FadeUp>
      ))}
      {node.files.length > 0 && (
        <Card>
          <ul className="-mx-3">
            {node.files.map((f) => (
              <FileRow key={f.href} file={f} />
            ))}
          </ul>
        </Card>
      )}
    </div>
  )
}

function FolderBlock({ folder, top = false }) {
  const n = countFiles(folder)
  return (
    <details open={top} className={`${top ? 'rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm md:p-6' : 'rounded-2xl border border-slate-200 bg-surface/60 p-3'}`}>
      <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl p-1 [&::-webkit-details-marker]:hidden">
        <span className={`flex shrink-0 items-center justify-center rounded-xl bg-accent-300/25 text-accent-600 ${top ? 'size-11' : 'size-9'}`}>
          <Folder className={top ? 'size-5' : 'size-4'} />
        </span>
        <span className={`flex-1 font-semibold text-slate-900 ${top ? 'text-lg' : 'text-sm'}`}>{folder.name}</span>
        <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {n} {n === 1 ? 'file' : 'files'}
        </span>
        <ChevronRight className="size-4 shrink-0 text-slate-400 transition [details[open]>summary>&]:rotate-90" />
      </summary>
      <div className="mt-3 space-y-3 pl-2 md:pl-4">
        {folder.folders.map((f) => (
          <FolderBlock key={f.name} folder={f} />
        ))}
        {folder.files.length > 0 && (
          <ul className="-mx-1">
            {folder.files.map((f) => (
              <FileRow key={f.href} file={f} />
            ))}
          </ul>
        )}
      </div>
    </details>
  )
}
