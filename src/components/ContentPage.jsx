import PageHeader from './PageHeader'
import { Container, FadeUp, Text } from './Section'

// Renders an inner page from a data object in src/data/pages.js.
// `children` (optional) is extra content placed after the sections (staff grid, documents, ...).
export default function ContentPage({ page, children }) {
  return (
    <>
      <PageHeader title={page.title} parent={page.parent} />
      <section className="bg-white py-16 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl space-y-10">
            {page.sections.map((s, i) => (
              <FadeUp key={`${s.heading}-${i}`}>
                <div className={s.level === 3 ? 'rounded-3xl border border-slate-200 bg-surface p-6 md:p-8' : ''}>
                  {s.level === 3 ? (
                    <h3 className="mb-3 text-xl font-bold text-slate-900">{s.heading}</h3>
                  ) : (
                    <h2 className="mb-4 font-serif-display text-3xl tracking-tight text-slate-900 md:text-4xl">{s.heading}</h2>
                  )}
                  {s.body !== undefined && <Text value={s.body} what={`Text under “${s.heading}”`} source={page.source} />}
                  {s.list && (
                    <ul className="mt-4 space-y-2">
                      {s.list.map((li) => (
                        <li key={li} className="flex items-start gap-2.5 text-slate-700">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-brand-600" />
                          <span>{li}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </FadeUp>
            ))}
          </div>
        </Container>
      </section>
      {children}
    </>
  )
}
