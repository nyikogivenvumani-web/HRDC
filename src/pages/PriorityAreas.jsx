import { ArrowUpRight, Check } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { Card, CheckList, FadeUp, Section } from '../components/Section'
import { priorityAreas as page } from '../data/pages'

// Small lead-in line above a big heading, as on the live page.
function LabelledHeading({ label, heading, dark = false }) {
  return (
    <div className="max-w-3xl">
      {label && <span className={`text-sm font-semibold italic ${dark ? 'text-accent-400' : 'text-brand-600'}`}>{label}</span>}
      <h2 className={`mt-2 font-serif-display text-4xl tracking-tight md:text-5xl ${dark ? 'text-white' : 'text-slate-900'}`}>{heading}</h2>
    </div>
  )
}

export default function PriorityAreas() {
  const { plan, pipeline, taskTeams, needs, breakdown } = page

  return (
    <>
      <PageHeader title={page.title} parent={page.parent} />

      {/* Implementation Plan */}
      <Section className="bg-white">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <FadeUp className="lg:col-span-5">
            <LabelledHeading heading={plan.heading} />
          </FadeUp>
          <FadeUp delay={0.1} className="lg:col-span-7">
            <p className="font-serif-display text-2xl leading-snug text-slate-900 md:text-3xl">{plan.body}</p>
          </FadeUp>
        </div>
      </Section>

      {/* Skills Pipeline: numbered steps */}
      <Section className="bg-surface">
        <LabelledHeading label={pipeline.label} heading={pipeline.heading} />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {pipeline.items.map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.08} className="h-full">
              <Card className="relative h-full">
                <span className="font-serif-display text-4xl text-brand-600">0{i + 1}</span>
                <h3 className="mt-4 font-bold text-slate-900">{item.title}</h3>
                {item.text && <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>}
              </Card>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* Technical Task Teams */}
      <section className="relative overflow-hidden bg-slate-900 py-20 md:py-24">
        <div className="pointer-events-none absolute -left-24 -top-24 size-96 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4">
          <LabelledHeading label={taskTeams.label} heading={taskTeams.heading} dark />
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {taskTeams.items.map((item, i) => (
              <FadeUp key={item.title} delay={(i % 3) * 0.08} className="h-full">
                <div className="flex h-full items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white">
                    <Check className="size-4" strokeWidth={3} />
                  </span>
                  <div>
                    <h3 className="font-bold text-white">{item.title}</h3>
                    {item.text && <p className="mt-1 text-sm leading-relaxed text-slate-300">{item.text}</p>}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Needs identified by Council */}
      <Section className="bg-white">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          <FadeUp>
            <LabelledHeading heading={needs.heading} />
            <p className="mt-6 leading-relaxed text-slate-600">{needs.intro}</p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <Card className="bg-surface">
              <CheckList items={needs.items} className="font-medium text-slate-900" />
              <p className="mt-8 border-t border-slate-200 pt-6 text-sm leading-relaxed text-slate-600">{needs.outro}</p>
            </Card>
          </FadeUp>
        </div>
      </Section>

      {/* Breakdown of Implementation Plan: links to the area pages */}
      <Section className="bg-surface">
        <LabelledHeading heading={breakdown.heading} />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {breakdown.items.map((item, i) => (
            <FadeUp key={item.href} delay={(i % 3) * 0.08} className="h-full">
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full items-center justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 transition hover:border-brand-200 hover:shadow-xl"
              >
                <h3 className="font-bold leading-snug text-slate-900 group-hover:text-brand-600">{item.title}</h3>
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition group-hover:bg-brand-600 group-hover:text-white">
                  <ArrowUpRight className="size-4" />
                </span>
              </a>
            </FadeUp>
          ))}
        </div>
      </Section>
    </>
  )
}
