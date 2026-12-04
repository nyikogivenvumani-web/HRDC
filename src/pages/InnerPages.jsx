import { Calendar, ArrowUpRight } from 'lucide-react'
import ContentPage from '../components/ContentPage'
import PageHeader from '../components/PageHeader'
import { FadeUp, Section } from '../components/Section'
import { aboutUs } from '../data/pages'
import { news, newsArchive, reports, reportsArchive } from '../data/lists'

export const AboutUs = () => <ContentPage page={aboutUs} />

function PostList({ items, archive }) {
  return (
    <Section>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {items.map((post, i) => {
          const Tag = post.href ? 'a' : 'div'
          return (
            <FadeUp key={`${post.title}-${i}`} delay={(i % 2) * 0.1} className="h-full">
              <Tag
                {...(post.href ? { href: post.href, target: '_blank', rel: 'noreferrer' } : {})}
                className="group flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-surface p-6 transition hover:border-brand-200 hover:bg-white hover:shadow-xl"
              >
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Calendar className="size-3.5" /> {post.date}
                  </span>
                  <h3 className="text-lg font-bold leading-snug text-slate-900 group-hover:text-brand-600">{post.title}</h3>
                </div>
                {post.href && (
                  <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-brand-600">
                    See More <ArrowUpRight className="size-3.5" />
                  </span>
                )}
              </Tag>
            </FadeUp>
          )
        })}
      </div>
      <div className="mt-12 text-center">
        <a
          href={archive}
          target="_blank"
          rel="noreferrer"
          className="inline-flex rounded-full border border-slate-200 bg-white px-8 py-3.5 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50"
        >
          Older posts
        </a>
      </div>
    </Section>
  )
}

export function NewsMedia() {
  return (
    <>
      <PageHeader title="News & Media" parent="News & Publications" />
      <PostList items={news} archive={newsArchive} />
    </>
  )
}

export function Reports() {
  return (
    <>
      <PageHeader title="Reports" parent="News & Publications" />
      <PostList items={reports} archive={reportsArchive} />
    </>
  )
}
