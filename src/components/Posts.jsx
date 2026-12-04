import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, Download, FileText } from 'lucide-react'
import { categories } from '../data/posts'

// Shared pieces for news posts, reports and documents.

// Article text that came from the old WordPress site (already cleaned to simple tags when generated).
export function Prose({ html, className = '' }) {
  return (
    <div
      className={`prose prose-slate max-w-none prose-headings:font-serif-display prose-headings:font-normal prose-a:text-brand-600 hover:prose-a:text-brand-700 prose-strong:text-slate-900 prose-li:marker:text-brand-600 prose-video:rounded-2xl ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

export function CategoryBadge({ slug }) {
  if (!categories[slug]) return null
  return (
    <span className="inline-flex rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-brand-700">
      {categories[slug]}
    </span>
  )
}

export function FileButtons({ files, size = 'md' }) {
  if (!files?.length) return null
  const pad = size === 'sm' ? 'px-4 py-2 text-xs' : 'px-5 py-2.5 text-sm'
  return (
    <div className="flex flex-wrap gap-2">
      {files.map((f) => (
        <a
          key={f.href}
          href={f.href}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={`inline-flex items-center gap-2 rounded-full bg-slate-900 font-semibold text-white shadow-sm transition hover:bg-slate-800 ${pad}`}
        >
          <Download className="size-4" /> {f.label}
        </a>
      ))}
    </div>
  )
}

// Card for one post in a list. `showFiles` adds the download buttons (used for Reports).
export function PostCard({ post, showFiles = false }) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 transition hover:border-brand-200 hover:shadow-xl">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {post.categories.map((c) => (
          <CategoryBadge key={c} slug={c} />
        ))}
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <Calendar className="size-3.5" /> {post.date}
        </span>
      </div>
      <h3 className="line-clamp-3 text-lg font-bold leading-snug text-slate-900 group-hover:text-brand-600" title={post.title}>
        <Link to={post.path} className="after:absolute after:inset-0 after:rounded-3xl">
          {post.title}
        </Link>
      </h3>
      {post.excerpt && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-600">{post.excerpt}</p>}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 transition-transform group-hover:translate-x-1">
          See More <ArrowRight className="size-3.5" />
        </span>
        {showFiles && (
          <div className="relative z-10">
            <FileButtons files={post.files} size="sm" />
          </div>
        )}
      </div>
    </article>
  )
}

// Card for a document from the Publications or Research library.
export function DocumentCard({ doc, to }) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-6 transition hover:border-brand-200 hover:shadow-xl">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
        <FileText className="size-6" />
      </span>
      <h3 className="mt-5 font-bold leading-snug text-slate-900 group-hover:text-brand-600">
        <Link to={to} className="after:absolute after:inset-0 after:rounded-3xl">
          {doc.label}
        </Link>
      </h3>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 transition-transform group-hover:translate-x-1">
          See More <ArrowRight className="size-3.5" />
        </span>
        <div className="relative z-10">
          <FileButtons files={doc.files} size="sm" />
        </div>
      </div>
    </article>
  )
}
