import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Calendar, FileText, Library } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import PostBrowser from '../components/PostBrowser'
import { CategoryBadge, DocumentCard, FileButtons, PostCard, Prose } from '../components/Posts'
import { Card, Section } from '../components/Section'
import { categories, posts } from '../data/posts'
import { publications, research } from '../data/documents'

// The live News & Media page lists these three categories, newest first.
const NEWS_CATEGORIES = ['media-statements', 'news-highlights', 'events']
const newsPosts = posts.filter((p) => p.categories.some((c) => NEWS_CATEGORIES.includes(c)))

const postKey = (p) => p.id
const postText = (p) => `${p.title} ${p.excerpt}`
const stripTags = (html) => html.replace(/<[^>]+>/g, ' ')

// ---------------------------------------------------------------- News & Media
export function NewsMedia() {
  return (
    <>
      <PageHeader title="News & Media" parent="News & Publications" />
      <Section className="bg-surface">
        <PostBrowser
          items={newsPosts}
          filters={NEWS_CATEGORIES}
          itemKey={postKey}
          searchText={postText}
          renderItem={(p) => <PostCard post={p} />}
          emptyText="No news matches your search."
        />
      </Section>
    </>
  )
}

// ---------------------------------------------------------------- /category/:slug (Reports, Articles, ...)
export function CategoryPage() {
  const { slug } = useParams()
  const name = categories[slug]
  const items = posts.filter((p) => p.categories.includes(slug))
  if (!name) return <NotFoundBlock />
  const isReports = slug === 'reports'
  return (
    <>
      <PageHeader title={name} parent="News & Publications" />
      <Section className="bg-surface">
        <PostBrowser
          items={items}
          itemKey={postKey}
          searchText={postText}
          renderItem={(p) => <PostCard post={p} showFiles={isReports} />}
          emptyText="Nothing matches your search."
        />
      </Section>
    </>
  )
}

// ---------------------------------------------------------------- single post (same URL as the live site)
export function PostPage() {
  const { pathname } = useLocation()
  const path = pathname.replace(/\/+$/, '')
  const index = posts.findIndex((p) => p.path === path)
  const post = posts[index]
  const [state, setState] = useState({ id: null, html: '', error: false })

  useEffect(() => {
    if (!post) return
    let alive = true
    fetch(`/data/posts/${post.id}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((d) => alive && setState({ id: post.id, html: d.html, error: false }))
      .catch(() => alive && setState({ id: post.id, html: '', error: true }))
    return () => {
      alive = false
    }
  }, [post])

  if (!post) return <NotFoundBlock />

  const loading = state.id !== post.id
  const main = post.categories.find((c) => NEWS_CATEGORIES.includes(c))
  const back = main ? { to: '/news-media', label: 'News & Media' } : { to: `/category/${post.categories[0]}`, label: categories[post.categories[0]] }

  // Previous / next within the same list
  const siblings = main ? newsPosts : posts.filter((p) => p.categories.includes(post.categories[0]))
  const at = siblings.findIndex((p) => p.id === post.id)
  const newer = siblings[at - 1]
  const older = siblings[at + 1]

  return (
    <>
      <section className="bg-linear-to-b from-brand-50 via-surface to-white pb-12 pt-14 md:pt-20">
        <div className="mx-auto max-w-4xl px-4">
          <Link to={back.to} className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900">
            <ArrowLeft className="size-4" /> {back.label}
          </Link>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {post.categories.map((c) => (
              <CategoryBadge key={c} slug={c} />
            ))}
            <span className="inline-flex items-center gap-1.5 text-sm text-slate-500">
              <Calendar className="size-4" /> {post.date}
            </span>
          </div>
          <h1 className="font-serif-display text-3xl leading-tight tracking-tight text-slate-900 md:text-5xl">{post.title}</h1>
          {post.files.length > 0 && (
            <div className="mt-8">
              <FileButtons files={post.files} />
            </div>
          )}
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4">
          {loading ? (
            <div className="space-y-3" aria-label="Loading">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-4 animate-pulse rounded bg-slate-100" style={{ width: `${90 - i * 7}%` }} />
              ))}
            </div>
          ) : state.error ? (
            <p className="text-slate-600">This article could not be loaded. Please refresh the page.</p>
          ) : (
            <Prose html={state.html} />
          )}

          {(newer || older) && (
            <nav className="mt-16 grid grid-cols-1 gap-4 border-t border-slate-100 pt-10 sm:grid-cols-2" aria-label="More articles">
              {newer ? (
                <Link to={newer.path} className="group rounded-3xl border border-slate-200 bg-surface p-5 transition hover:border-brand-200 hover:bg-white">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <ArrowLeft className="size-3.5" /> Newer
                  </span>
                  <p className="mt-2 line-clamp-2 font-semibold text-slate-900 group-hover:text-brand-600">{newer.title}</p>
                </Link>
              ) : (
                <span />
              )}
              {older && (
                <Link to={older.path} className="group rounded-3xl border border-slate-200 bg-surface p-5 text-right transition hover:border-brand-200 hover:bg-white">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Older <ArrowRight className="size-3.5" />
                  </span>
                  <p className="mt-2 line-clamp-2 font-semibold text-slate-900 group-hover:text-brand-600">{older.title}</p>
                </Link>
              )}
            </nav>
          )}
        </div>
      </section>
    </>
  )
}

// ---------------------------------------------------------------- document libraries
const LIBRARIES = {
  publications: { title: 'Publications & Reports', path: '/publications-reports', docs: publications },
  research: { title: 'Research Reports', path: '/research-reports', docs: research },
}
const docText = (d) => `${d.label} ${d.title} ${stripTags(d.html)}`

export function DocumentLibrary({ library }) {
  const lib = LIBRARIES[library]
  return (
    <>
      <PageHeader title={lib.title} parent="News & Publications" />
      <Section className="bg-surface">
        <PostBrowser
          items={lib.docs}
          itemKey={(d) => d.slug}
          searchText={docText}
          renderItem={(d) => <DocumentCard doc={d} to={`/services/${d.slug}`} />}
          emptyText="No documents match your search."
        />
      </Section>
    </>
  )
}

// /services/:slug — one document, with the rest of its library alongside (as on the live site)
export function DocumentPage() {
  const { slug } = useParams()
  const key = Object.keys(LIBRARIES).find((k) => LIBRARIES[k].docs.some((d) => d.slug === slug))
  if (!key) return <NotFoundBlock />
  const lib = LIBRARIES[key]
  const doc = lib.docs.find((d) => d.slug === slug)

  return (
    <>
      <PageHeader title={doc.title} parent={lib.title} />
      <Section className="bg-white">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <article className="lg:col-span-8">
            {doc.html.trim() && <Prose html={doc.html} className="mb-10" />}
            <div className="rounded-3xl border border-slate-200 bg-surface p-6">
              <p className="mb-4 flex items-center gap-2 font-semibold text-slate-900">
                <FileText className="size-5 text-brand-600" /> {doc.title}
              </p>
              <FileButtons files={doc.files} />
            </div>
          </article>

          <aside className="lg:col-span-4">
            <Card className="bg-surface lg:sticky lg:top-28">
              <Link to={lib.path} className="mb-4 flex items-center gap-2 font-serif-display text-2xl text-slate-900 hover:text-brand-600">
                <Library className="size-5 text-brand-600" /> {lib.title}
              </Link>
              <ul className="max-h-[60vh] space-y-1 overflow-y-auto pr-1">
                {lib.docs.map((d) => (
                  <li key={d.slug}>
                    <Link
                      to={`/services/${d.slug}`}
                      aria-current={d.slug === slug ? 'page' : undefined}
                      className={`block rounded-xl px-3 py-2 text-sm transition ${
                        d.slug === slug ? 'bg-slate-900 font-semibold text-white' : 'text-slate-700 hover:bg-white hover:text-brand-700'
                      }`}
                    >
                      {d.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          </aside>
        </div>
      </Section>
    </>
  )
}

// ---------------------------------------------------------------- not found (unknown post/category/document)
function NotFoundBlock() {
  return (
    <>
      <PageHeader title="Page not found" />
      <div className="py-20 text-center">
        <Link to="/news-media" className="rounded-full bg-slate-900 px-8 py-3.5 font-semibold text-white hover:bg-slate-800">
          News & Media
        </Link>
      </div>
    </>
  )
}
