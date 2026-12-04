import { Check } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { Card, CheckList, FadeUp, Section, SplitHeading, Text } from '../components/Section'
import { whoWeAre as page } from '../data/pages'

export default function WhoWeAre() {
  const { intro, mission, vision, aims, objectives, history } = page

  return (
    <>
      <PageHeader title={page.title} parent={page.parent} />

      {/* Intro + Mission | Vision & Aims */}
      <Section className="bg-white">
        <FadeUp>
          <p className="mx-auto max-w-4xl text-center text-lg leading-relaxed text-slate-600 md:text-xl">{intro}</p>
        </FadeUp>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <FadeUp className="h-full">
            <Card className="h-full bg-surface">
              <SplitHeading parts={mission.heading} className="mb-8 text-3xl md:text-4xl" />
              <CheckList items={mission.items} />
            </Card>
          </FadeUp>

          <div className="space-y-6">
            <FadeUp delay={0.1}>
              <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-6 text-white md:p-8">
                <div className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-brand-600/40 blur-2xl" />
                <h2 className="relative font-serif-display text-3xl tracking-tight text-white md:text-4xl">
                  {vision.heading[0]} <span className="italic text-accent-400">{vision.heading[1]}</span>
                </h2>
                <p className="relative mt-6 font-serif-display text-2xl leading-snug md:text-3xl">{vision.text}</p>
              </div>
            </FadeUp>
            <FadeUp delay={0.2}>
              <Card className="bg-surface">
                <SplitHeading parts={aims.heading} className="mb-6 text-3xl md:text-4xl" />
                <Text value={aims.text} />
              </Card>
            </FadeUp>
          </div>
        </div>
      </Section>

      {/* Objectives with photo */}
      <Section className="bg-surface">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <FadeUp>
            <img
              src={objectives.image}
              alt=""
              className="h-80 w-full rounded-3xl border border-slate-200 object-cover shadow-xl shadow-slate-900/5 md:h-[28rem]"
            />
          </FadeUp>
          <div>
            <SplitHeading parts={objectives.heading} className="mb-8 text-4xl md:text-5xl" />
            <ol className="relative space-y-6 border-l-2 border-slate-200 pl-8">
              {objectives.items.map((o, i) => (
                <FadeUp key={o.title} delay={i * 0.1}>
                  <li className="relative">
                    <span className="absolute -left-[2.85rem] top-0 flex size-8 items-center justify-center rounded-lg border border-brand-200 bg-white text-brand-600 shadow-sm">
                      <Check className="size-4" strokeWidth={3} />
                    </span>
                    <h3 className="text-lg font-bold tracking-wide text-slate-900">{o.title}</h3>
                    <p className="mt-1 leading-relaxed text-slate-600">{o.text}</p>
                  </li>
                </FadeUp>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* Founding history */}
      <Section className="bg-white">
        <div className="mb-12 text-center">
          <SplitHeading parts={history.heading} />
        </div>
        <div className="mx-auto max-w-4xl space-y-6">
          {history.sections.map((s, i) => (
            <FadeUp key={s.heading}>
              <Card className="bg-surface">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 md:text-2xl">{s.heading}</h3>
                </div>
                <Text value={s.body} />
              </Card>
            </FadeUp>
          ))}
        </div>
      </Section>
    </>
  )
}
