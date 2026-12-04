import { Briefcase, ExternalLink, FlaskConical, GraduationCap, Landmark, Wrench } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { Card, FadeUp, Section, SectionHeading, Text } from '../components/Section'
import { strategy as page } from '../data/pages'

// Icons for the four "Economic Performance" elements, in the live page's order.
const elementIcons = [GraduationCap, Wrench, FlaskConical, Briefcase]

export default function Strategy() {
  const { intro, economic, departments, forum } = page

  return (
    <>
      <PageHeader title={page.title} parent={page.parent} />

      {/* Introduction */}
      <Section className="bg-white">
        <FadeUp className="mx-auto max-w-3xl">
          <Text value={intro} className="text-lg leading-relaxed text-slate-600 first:text-slate-900" />
        </FadeUp>
      </Section>

      {/* Economic Performance */}
      <section className="relative overflow-hidden bg-slate-900 py-20 text-white md:py-24">
        <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4">
          <span className="text-sm font-semibold italic text-accent-400">{economic.label}</span>
          <h2 className="mt-2 font-serif-display text-4xl tracking-tight text-white md:text-5xl">{economic.heading}</h2>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {economic.elements.map((el, i) => {
              const Icon = elementIcons[i] ?? GraduationCap
              return (
                <FadeUp key={el} delay={i * 0.1} className="h-full">
                  <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition hover:bg-white/10">
                    <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-600 text-white">
                      <Icon className="size-6" />
                    </span>
                    <h3 className="mt-5 text-lg font-bold text-white">{el}</h3>
                  </div>
                </FadeUp>
              )
            })}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {economic.body.map((p, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <p className="leading-relaxed text-slate-300">{p}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Key Government Line Departments */}
      <Section className="bg-surface">
        <SectionHeading title={departments.heading} intro={departments.intro} />
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {departments.items.map((d, i) => (
            <FadeUp key={d.name} delay={(i % 2) * 0.1} className="h-full">
              <Card className="flex h-full flex-col">
                <div className="mb-4 flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                    <Landmark className="size-5" />
                  </span>
                  <h3 className="pt-1.5 text-lg font-bold text-slate-900">{d.name}</h3>
                </div>
                <div className="flex-1">
                  <Text value={d.body} className="text-sm leading-relaxed text-slate-600" />
                </div>
                <div className="mt-6 border-t border-slate-100 pt-5 text-sm">
                  <span className="text-slate-500">Website: </span>
                  <a
                    href={d.website.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-slate-900 hover:text-brand-600"
                  >
                    {d.website.label} <ExternalLink className="size-3.5" />
                  </a>
                </div>
              </Card>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* Provincial Coordinating Forum */}
      <Section className="bg-white">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading title={forum.heading} />
              <FadeUp>
                <div className="relative mt-8 overflow-hidden rounded-3xl bg-brand-700 p-6 text-white md:p-8">
                  <div className="pointer-events-none absolute -bottom-10 -right-10 size-40 rounded-full bg-accent-500/40 blur-2xl" />
                  <p className="relative font-serif-display text-2xl leading-snug md:text-3xl">{forum.highlight}</p>
                </div>
              </FadeUp>
            </div>
          </div>
          <FadeUp className="lg:col-span-7">
            <Text value={forum.body} />
          </FadeUp>
        </div>
      </Section>
    </>
  )
}
