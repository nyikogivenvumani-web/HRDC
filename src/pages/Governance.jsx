import { Users } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { Badge, Card, FadeUp, Section, SplitHeading, Text } from '../components/Section'
import { governance as page } from '../data/pages'
import { councilMembers } from '../data/council'

function MemberCard({ member }) {
  return (
    <div className="group h-full overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:border-brand-200 hover:shadow-xl">
      <div className="aspect-[4/5] overflow-hidden bg-slate-100">
        <img
          src={member.photo}
          alt={member.name}
          loading="lazy"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="space-y-1 p-4">
        <h3 className="text-sm font-bold leading-snug text-slate-900 group-hover:text-brand-600">{member.name}</h3>
        {member.title && <p className="text-xs leading-snug text-slate-500">{member.title}</p>}
      </div>
    </div>
  )
}

export default function Governance() {
  const { intro, tiers, council, exco, forum } = page

  return (
    <>
      <PageHeader title={page.title} parent={page.parent} />

      {/* Plenary text | tiers */}
      <Section className="bg-white">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
          <FadeUp>
            <SplitHeading parts={intro.heading} className="mb-6 text-4xl md:text-5xl" />
            <Text value={intro.body} />
          </FadeUp>

          <FadeUp delay={0.1}>
            <Card className="bg-surface">
              <span className="text-sm font-semibold italic text-brand-600">{tiers.label}</span>
              <h2 className="mt-1 font-serif-display text-3xl tracking-tight text-slate-900 md:text-4xl">{tiers.heading}</h2>
              <span className="mb-8 mt-4 block h-1 w-12 rounded-full bg-brand-600" />
              <ol className="space-y-3">
                {tiers.items.map((t, i) => (
                  <li key={t} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <span className="font-medium text-slate-900">{t}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-8 border-t border-slate-200 pt-6 text-sm leading-relaxed text-slate-600">{tiers.note}</p>
            </Card>
          </FadeUp>
        </div>
      </Section>

      {/* Council members */}
      <Section className="bg-surface">
        <div className="mb-12 space-y-4 text-center">
          <SplitHeading parts={council.heading} />
          <Badge tone="brand">
            <Users className="size-3.5" /> {council.label} · {councilMembers.length}
          </Badge>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4 xl:grid-cols-5">
          {councilMembers.map((m, i) => (
            <FadeUp key={m.photo} delay={(i % 5) * 0.05} className="h-full">
              <MemberCard member={m} />
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* EXCO + Provincial forum */}
      <Section className="bg-white">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {[exco, forum].map((block, i) => (
            <FadeUp key={block.heading} delay={i * 0.1} className="h-full">
              <Card className="h-full bg-surface">
                <h2 className="mb-5 text-xl font-bold tracking-wide text-slate-900 md:text-2xl">{block.heading}</h2>
                <Text value={block.body} />
              </Card>
            </FadeUp>
          ))}
        </div>
      </Section>
    </>
  )
}
