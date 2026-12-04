import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

// Shared building blocks, styled after the Mahumani reference.

export function Container({ className = '', children }) {
  return <div className={`mx-auto max-w-6xl px-4 ${className}`}>{children}</div>
}

export function Section({ id, className = 'bg-white', children }) {
  return (
    <section id={id} className={`py-20 md:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  )
}

export function Badge({ children, tone = 'slate' }) {
  const tones = {
    slate: 'bg-slate-100 text-slate-800',
    brand: 'bg-brand-50 text-brand-700',
    white: 'bg-white border border-slate-200 shadow-sm text-slate-700',
  }
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${tones[tone]}`}>
      {children}
    </span>
  )
}

export function SectionHeading({ badge, title, intro, center = false }) {
  return (
    <div className={`space-y-4 ${center ? 'mx-auto max-w-2xl text-center' : 'max-w-3xl'}`}>
      {badge && <Badge>{badge}</Badge>}
      <h2 className="font-serif-display text-4xl tracking-tight text-slate-900 md:text-5xl">{title}</h2>
      {intro && <div className="text-base leading-relaxed text-slate-600 md:text-lg">{intro}</div>}
    </div>
  )
}

export function FadeUp({ delay = 0, className = '', children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Marks where the exact wording from the live page still has to be pasted in.
// Search the code for "Pending" / "TODO-CONTENT" to find every spot that is left.
export function Pending({ what, source }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-accent-400 bg-accent-300/10 p-4 text-sm text-slate-700">
      <p className="font-semibold text-accent-600">Content pending</p>
      <p className="mt-1">
        {what}
        {source && (
          <>
            {' '}(copy exactly from{' '}
            <a href={source} target="_blank" rel="noreferrer" className="underline">
              {source.replace('https://', '')}
            </a>
            )
          </>
        )}
      </p>
    </div>
  )
}

// "Our Mission" style: first part plain, second part in HRDC colour (as on the live site).
export function SplitHeading({ parts, as: Tag = 'h2', className = 'text-4xl md:text-5xl' }) {
  const [plain, accent] = parts
  return (
    <Tag className={`font-serif-display tracking-tight text-slate-900 ${className}`}>
      {plain} <span className="italic text-brand-600">{accent}</span>
    </Tag>
  )
}

export function Card({ children, className = '' }) {
  return <div className={`rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm md:p-8 ${className}`}>{children}</div>
}

export function CheckList({ items, className = 'text-slate-600' }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className={`flex items-start gap-3 leading-relaxed ${className}`}>
          <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg border border-brand-200 bg-brand-50 text-brand-600">
            <Check className="size-3.5" strokeWidth={3} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

// Shows the text if it has been filled in, otherwise a Pending box.
// `value` may be a string or an array whose entries are:
//   'a paragraph'
//   { list: ['bullet', 'bullet'] }
//   { before: 'text ', link: 'click here', after: ':', href: 'https://...' }
//   { parts: ['text ', { link: 'linked words', href: 'https://...' }, ' more text'] }
export function Text({ value, what = 'Paragraph text', source, className = 'text-slate-600 leading-relaxed' }) {
  if (!value || (Array.isArray(value) && value.length === 0)) return <Pending what={what} source={source} />
  const paragraphs = Array.isArray(value) ? value : [value]
  return (
    <div className="space-y-4">
      {paragraphs.map((p, i) => {
        if (typeof p === 'string') return <p key={i} className={className}>{p}</p>
        if (p.list) return <CheckList key={i} items={p.list} className={className} />
        if (p.parts) {
          return (
            <p key={i} className={className}>
              {p.parts.map((part, j) =>
                typeof part === 'string' ? (
                  part
                ) : (
                  <a key={j} href={part.href} target="_blank" rel="noreferrer" className="font-semibold text-brand-600 underline underline-offset-2 hover:text-brand-700">
                    {part.link}
                  </a>
                ),
              )}
            </p>
          )
        }
        return (
          <p key={i} className={className}>
            {p.before}
            <a href={p.href} target="_blank" rel="noreferrer" className="font-semibold text-brand-600 underline underline-offset-2 hover:text-brand-700">
              {p.link}
            </a>
            {p.after}
          </p>
        )
      })}
    </div>
  )
}
