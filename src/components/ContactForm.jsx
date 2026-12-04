import { useState } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { contacts } from '../data/site'

// Contact form, sent through Formspree (as on the Mahumani reference site).
// Set VITE_FORMSPREE_ID (in .env.local, or in the Vercel project settings) to the
// HRDC form's ID, e.g. VITE_FORMSPREE_ID=abcdwxyz. Until it is set, "Send" opens the
// visitor's email app with the message addressed to the HRDC contacts instead.
const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID
const MAIL_TO = contacts.map((c) => c.email).join(',')

// `fields`: [{ name, label, type?, required?, textarea? }]; labels are the live site's wording.
export default function ContactForm({ fields, submitLabel = 'Send', formName = 'Contact form' }) {
  const empty = Object.fromEntries(fields.map((f) => [f.name, '']))
  const [values, setValues] = useState(empty)
  const [status, setStatus] = useState('idle') // idle | sending | sent | mailto | error
  const [error, setError] = useState('')

  const set = (name) => (e) => setValues((v) => ({ ...v, [name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    const from = values.name || values.email
    const subject = values.subject || `Website enquiry from ${from}`

    if (!FORMSPREE_ID) {
      const body = fields.map((f) => `${f.label.replace(' (required)', '')}: ${values[f.name]}`).join('\n\n')
      window.location.href = `mailto:${MAIL_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus('mailto')
      return
    }

    setStatus('sending')
    setError('')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...values, _subject: `${formName}: ${subject}`, _replyto: values.email }),
      })
      if (res.ok) {
        setStatus('sent')
        setValues(empty)
      } else {
        const data = await res.json().catch(() => null)
        setError(data?.errors?.[0]?.message || 'Something went wrong. Please try again.')
        setStatus('error')
      }
    } catch {
      setError('Unable to send your message right now. Please check your internet connection.')
      setStatus('error')
    }
  }

  if (status === 'sent' || status === 'mailto') {
    return (
      <div className="flex flex-col items-center py-10 text-center" role="status">
        <span className="flex size-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="size-7" />
        </span>
        <p className="mt-4 text-xl font-bold text-slate-900">{status === 'sent' ? 'Thank you, your message has been sent.' : 'Your email app has been opened.'}</p>
        <p className="mt-2 max-w-sm text-sm text-slate-600">
          {status === 'sent' ? 'We will get back to you.' : 'Press send in your email app to deliver the message.'}
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-6 text-sm font-semibold text-brand-600 hover:text-brand-700">
          Send another message
        </button>
      </div>
    )
  }

  const input =
    'w-full rounded-xl border border-slate-200 bg-surface px-4 py-3 text-sm text-slate-900 transition placeholder:text-slate-400 focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10'

  return (
    <form onSubmit={onSubmit} className="space-y-5" aria-label={formName}>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {fields.map((f) => (
          <label key={f.name} className={`block ${f.textarea || f.wide ? 'sm:col-span-2' : ''}`}>
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">{f.label}</span>
            {f.textarea ? (
              <textarea name={f.name} rows={6} required={f.required} value={values[f.name]} onChange={set(f.name)} className={`${input} resize-y`} />
            ) : (
              <input name={f.name} type={f.type ?? 'text'} required={f.required} value={values[f.name]} onChange={set(f.name)} className={input} />
            )}
          </label>
        ))}
      </div>

      {status === 'error' && <p className="rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-700" role="alert">{error}</p>}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-8 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 disabled:opacity-60"
      >
        {status === 'sending' ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
        {submitLabel}
      </button>
    </form>
  )
}
