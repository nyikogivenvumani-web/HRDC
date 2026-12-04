import { BarChart3, BookOpen, Megaphone, UserRound } from 'lucide-react'
import PageHeader from '../components/PageHeader'
import { Card, FadeUp, Section, SectionHeading, Text } from '../components/Section'
import { secretariat as page } from '../data/pages'
import { extendedStaff, secretariatStaff } from '../data/lists'

// Icons for the three Function units, in the live page's order.
const unitIcons = [BookOpen, Megaphone, BarChart3]

function StaffCard({ person }) {
  return (
    <div className="group h-full overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:border-brand-200 hover:shadow-xl">
      <div className="aspect-[4/5] overflow-hidden bg-slate-100">
        {person.photo ? (
          <img
            src={person.photo}
            alt={person.name}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-linear-to-b from-slate-100 to-slate-200 text-slate-400">
            <UserRound className="size-20" strokeWidth={1.25} />
          </div>
        )}
      </div>
      <div className="space-y-1 p-4">
        <h3 className="text-sm font-bold leading-snug text-slate-900 group-hover:text-brand-600">{person.name}</h3>
        <p className="text-xs leading-snug text-slate-500">{person.title}</p>
      </div>
    </div>
  )
}

export default function Secretariat() {
  const { intro, structure, function: fn } = page

  return (
    <>
      <PageHeader title={page.title} parent={page.parent} />

      {/* Introduction and responsibilities */}
      <Section className="bg-white">
        <FadeUp className="mx-auto max-w-3xl">
          <Text value={intro} />
        </FadeUp>
      </Section>

      {/* Structure: three programmes */}
      <Section className="bg-surface">
        <SectionHeading title={structure.heading} intro={structure.body} />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {structure.programmes.map((p, i) => (
            <FadeUp key={p.title} delay={i * 0.1} className="h-full">
              <Card className="h-full">
                <span className="flex size-9 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.text}</p>
              </Card>
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* Function: three units */}
      <Section className="bg-white">
        <SectionHeading title={fn.heading} />
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {fn.units.map((u, i) => {
            const Icon = unitIcons[i] ?? BookOpen
            return (
              <FadeUp key={u.title} delay={i * 0.1} className="h-full">
                <Card className="h-full bg-surface">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{u.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{u.text}</p>
                </Card>
              </FadeUp>
            )
          })}
        </div>
      </Section>

      {/* Management & Staff */}
      <Section className="bg-surface">
        <SectionHeading title={page.staffHeading} center />
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {secretariatStaff.map((p, i) => (
            <FadeUp key={`${p.name}-${p.title}`} delay={(i % 4) * 0.05} className="h-full">
              <StaffCard person={p} />
            </FadeUp>
          ))}
        </div>
      </Section>

      {/* Extended staff */}
      <Section className="bg-white">
        <SectionHeading title={page.extendedHeading} center />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {extendedStaff.map((p, i) => (
            <FadeUp key={p.name} delay={(i % 3) * 0.05} className="h-full">
              <div className="flex h-full items-start gap-4 rounded-3xl border border-slate-200 bg-surface p-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm">
                  <UserRound className="size-5" />
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">{p.name}</h3>
                  <p className="mt-1 text-xs leading-snug text-slate-500">{p.role}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </Section>
    </>
  )
}
