import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react'
import { categories } from '../data/posts'
import { FadeUp } from './Section'

const PER_PAGE = 12

// Searchable, filterable, paginated list. Page, search and filter live in the URL
// (?page=2&q=summit&type=events) so the browser Back button returns to the same place.
// `renderItem(item)` draws one card; `searchText(item)` gives the text a search matches against.
export default function PostBrowser({ items, renderItem, searchText, filters = [], itemKey, emptyText = 'Nothing found.' }) {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const type = params.get('type') ?? ''
  const page = Math.max(1, Number(params.get('page')) || 1)

  const update = (changes) => {
    const next = new URLSearchParams(params)
    for (const [k, v] of Object.entries(changes)) {
      if (v === '' || v === null || v === 1) next.delete(k)
      else next.set(k, String(v))
    }
    setParams(next, { replace: 'q' in changes })
  }

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return items.filter(
      (it) => (!type || it.categories?.includes(type)) && (!needle || searchText(it).toLowerCase().includes(needle)),
    )
  }, [items, q, type, searchText])

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE))
  const current = Math.min(page, pages)
  const shown = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE)

  const goTo = (n) => {
    update({ page: n })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div>
      {/* Search + filters */}
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {filters.length > 0 && (
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by type">
            {[{ slug: '', label: 'All' }, ...filters.map((f) => ({ slug: f, label: categories[f] }))].map((f) => (
              <button
                key={f.slug || 'all'}
                type="button"
                role="tab"
                aria-selected={type === f.slug}
                onClick={() => update({ type: f.slug, page: 1 })}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  type === f.slug ? 'bg-slate-900 text-white shadow-sm' : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
        <label className="relative block w-full lg:max-w-xs">
          <span className="sr-only">Search</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={q}
            onChange={(e) => update({ q: e.target.value, page: 1 })}
            placeholder="Search…"
            className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
          {q && (
            <button
              type="button"
              onClick={() => update({ q: '', page: 1 })}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-slate-900"
              aria-label="Clear search"
            >
              <X className="size-4" />
            </button>
          )}
        </label>
      </div>

      <p className="mb-6 text-sm text-slate-500">
        {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
        {pages > 1 && ` · page ${current} of ${pages}`}
      </p>

      {shown.length === 0 ? (
        <p className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">{emptyText}</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((it, i) => (
            <FadeUp key={itemKey(it)} delay={(i % 3) * 0.05} className="h-full">
              {renderItem(it)}
            </FadeUp>
          ))}
        </div>
      )}

      {/* Pagination */}
      {pages > 1 && (
        <nav className="mt-12 flex flex-wrap items-center justify-center gap-2" aria-label="Pages">
          <button
            type="button"
            disabled={current === 1}
            onClick={() => goTo(current - 1)}
            className="flex size-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 disabled:opacity-40"
            aria-label="Previous page"
          >
            <ChevronLeft className="size-4" />
          </button>
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => goTo(n)}
              aria-current={n === current ? 'page' : undefined}
              className={`size-10 rounded-full text-sm font-semibold transition ${
                n === current ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            disabled={current === pages}
            onClick={() => goTo(current + 1)}
            className="flex size-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:bg-slate-50 disabled:opacity-40"
            aria-label="Next page"
          >
            <ChevronRight className="size-4" />
          </button>
        </nav>
      )}
    </div>
  )
}
