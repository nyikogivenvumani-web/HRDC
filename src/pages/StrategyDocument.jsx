import { BookOpen, ClipboardList, Download, Eye, FileText, Lightbulb, Target } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { Card, FadeUp, Section, SectionHeading, Text } from '../components/Section'
import { strategyDocument as page } from '../data/pages'
import { strategyDocuments } from '../data/lists'

// One lucide icon per document (the `icon` field in src/data/lists.js). FileText is the fallback.
const docIcons = { plan: ClipboardList, idea: Lightbulb, target: Target, book: BookOpen }

export default function StrategyDocument() {
  const { intro, challenges, newStrategy, body, quote, closing, callToAction } = page

  return (
    <>
      <PageHeader title={page.title} parent={page.parent} />

      {/* Intro + challenges */}
      <Section className="bg-surface">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
          <FadeUp>
            <p className="font-serif-display text-3xl leading-snug text-slate-900 md:text-4xl">{intro}</p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <Card>
              <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-brand-600">{challenges.heading}</h2>
              <ul className="flex flex-wrap gap-2">
                {challenges.items.map((c) => (
                  <li key={c} className="rounded-full border border-slate-200 bg-surface px-4 py-2 text-sm font-medium text-slate-800">
                    {c}
                  </li>
                ))}
              </ul>
            </Card>
          </FadeUp>
        </div>
      </Section>

      {/* This new strategy therefore */}
      <Section className="bg-white">
        <SectionHeading title={newStrategy.heading} />
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {newStrategy.items.map((item, i) => (
            <FadeUp key={item.title} delay={i * 0.1} className="h-full">
              <Card className="h-full bg-surface">
                <span className="font-serif-display text-4xl text-brand-600">0{i + 1}</span>
                <h3 className="mt-4 text-xs font-bold uppercase tracking-wider text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.text}</p>
              </Card>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* Closing text */}
      <Section className="bg-surface">
        <div className="mx-auto max-w-3xl space-y-10">
          <FadeUp>
            <Text value={body} />
          </FadeUp>
          <FadeUp>
            <blockquote className="border-l-4 border-brand-600 pl-6 font-serif-display text-3xl leading-snug text-slate-900 md:text-4xl">
              {quote}
            </blockquote>
          </FadeUp>
          <FadeUp>
            <Text value={closing} />
          </FadeUp>
          <FadeUp>
            <p className="rounded-3xl bg-slate-900 p-8 text-center font-serif-display text-2xl italic text-white md:text-3xl">{callToAction}</p>
          </FadeUp>
        </div>
      </Section>
      {/* Documents (last on the live page too) */}
      <Section className="bg-white">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {strategyDocuments.map((doc, i) => {
            const ButtonIcon = doc.button.startsWith('View') ? Eye : Download
            const DocIcon = docIcons[doc.icon] ?? FileText
            return (
              <FadeUp key={doc.href} delay={(i % 2) * 0.1} className="h-full">
                <a
                  href={doc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-surface p-6 transition hover:border-brand-200 hover:bg-white hover:shadow-xl md:p-8"
                >
                  <div className="flex items-start gap-5">
                    <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/20">
                      <DocIcon className="size-7" />
                    </span>
                    <h3 className="pt-1 text-lg font-bold leading-snug text-slate-900 group-hover:text-brand-600">{doc.title}</h3>
                  </div>
                  <span className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-xs font-semibold text-white transition group-hover:bg-slate-800">
                    <ButtonIcon className="size-4" /> {doc.button}
                  </span>
                </a>
              </FadeUp>
            )
          })}
        </div>
      </Section>

    </>
  )
}
