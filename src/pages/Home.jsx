import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { about, hero, strategyCards, tiles } from '../data/home'
import { Badge, FadeUp, Section, SectionHeading, Text } from '../components/Section'
import SmartLink from '../components/SmartLink'

const SOURCE = 'https://hrdcsa.org.za/'
const toItem = (link) => (link.startsWith('http') ? { href: link } : { to: link })

function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-brand-50 via-surface to-white pb-20 pt-16 md:pb-28 md:pt-24">
      <div className="pointer-events-none absolute -left-24 top-10 size-80 rounded-full bg-accent-300/20 blur-3xl" />
      <div className="mx-auto max-w-6xl px-4">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-6 flex justify-center">
          <Badge tone="white">
            <span className="size-2 animate-pulse rounded-full bg-brand-600" />
            <span className="normal-case tracking-normal">{hero.badge}</span>
          </Badge>
        </motion.div>

        <div className="mx-auto max-w-4xl space-y-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif-display text-5xl leading-[0.95] tracking-tight text-slate-900 md:text-7xl"
          >
            {hero.title} <span className="italic text-brand-700">{hero.titleAccent}</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col items-center justify-center gap-4 pt-4 sm:flex-row"
          >
            <Link
              to="/about-us"
              className="w-full rounded-full bg-slate-900 px-8 py-3.5 font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:-translate-y-0.5 hover:bg-slate-800 sm:w-auto"
            >
              About Us
            </Link>
            <Link
              to="/contact-us"
              className="w-full rounded-full border border-slate-200 bg-white px-8 py-3.5 font-semibold text-slate-900 shadow-sm transition hover:bg-slate-50 sm:w-auto"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>

        {/* Image collage from the live site's slider */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mx-auto mt-16 max-w-5xl rounded-3xl border border-slate-200/80 bg-white p-3 shadow-xl shadow-slate-900/5 md:p-4"
        >
          <div className="grid h-72 grid-cols-4 grid-rows-2 gap-3 md:h-96">
            <img src={tiles[3].image} alt="" className="col-span-2 row-span-2 size-full rounded-2xl object-cover" />
            <img src={tiles[0].image} alt="" className="col-span-2 size-full rounded-2xl object-cover" />
            <img src={tiles[1].image} alt="" className="size-full rounded-2xl object-cover" />
            <img src={tiles[5].image} alt="" className="size-full rounded-2xl object-cover object-top" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Tiles() {
  return (
    <Section className="bg-surface">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((tile, i) => (
          <FadeUp key={i} delay={(i % 3) * 0.1} className="h-full">
            <Link
              to={tile.link}
              className="group flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-brand-200 hover:shadow-xl"
            >
              <div className="space-y-4">
                <div className="h-44 overflow-hidden rounded-2xl border border-slate-100 bg-slate-100">
                  <img src={tile.image} alt={tile.heading} className="size-full object-cover transition-transform duration-300 group-hover:scale-105" />
                </div>
                <h3 className="pt-2 text-lg font-bold text-slate-900 transition-colors group-hover:text-brand-600">{tile.heading}</h3>
                {tile.text && <p className="text-sm leading-relaxed text-slate-600">{tile.text}</p>}
              </div>
              <div className="mt-4 flex items-center gap-1 border-t border-slate-100 pt-6 text-xs font-semibold text-brand-600 transition-transform group-hover:translate-x-1">
                READ MORE <ArrowRight className="size-3.5" />
              </div>
            </Link>
          </FadeUp>
        ))}
      </div>
    </Section>
  )
}

function StrategyCards() {
  return (
    <Section>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {strategyCards.map((card, i) => (
          <FadeUp key={card.heading} delay={i * 0.1} className="h-full">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-surface p-6 transition hover:border-slate-300 hover:shadow-md">
              <div className="space-y-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">{i + 1}</span>
                <h3 className="text-lg font-bold text-slate-900">
                  <SmartLink item={{ ...toItem(card.link), label: card.heading }} className="hover:text-brand-600" />
                </h3>
                <Text value={card.text} what={`Card text for “${card.heading}”`} source={SOURCE} className="text-sm leading-relaxed text-slate-600" />
              </div>
              <SmartLink
                item={{ ...toItem(card.link), label: 'See More' }}
                className="mt-6 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:underline"
              />
            </div>
          </FadeUp>
        ))}
      </div>
    </Section>
  )
}

function AboutBlock() {
  return (
    <Section className="bg-surface">
      <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12">
        <div className="md:col-span-5 md:sticky md:top-28">
          <SectionHeading badge={about.heading} title={about.subtitle} />
          <img src={tiles[5].image} alt="" className="mt-8 hidden h-72 w-full rounded-3xl object-cover md:block" />
        </div>
        <div className="space-y-4 md:col-span-7">
          {about.items.map((item, i) => (
            <FadeUp key={item.heading} delay={i * 0.1}>
              <div className="space-y-2 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">{i + 1}</span>
                  <h3 className="text-lg font-bold text-slate-900">{item.heading}</h3>
                </div>
                <div className="pl-11">
                  <Text value={item.text} what={`Text for “${item.heading}”`} source={SOURCE} className="text-sm leading-relaxed text-slate-600" />
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </Section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Tiles />
      <StrategyCards />
      <AboutBlock />
    </>
  )
}
