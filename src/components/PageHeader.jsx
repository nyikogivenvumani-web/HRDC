import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { Container } from './Section'

// Top of every inner page: breadcrumb + title, in the reference's light-gradient hero style.
export default function PageHeader({ title, parent }) {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-brand-50 via-surface to-white pb-14 pt-16 md:pb-20 md:pt-20">
      <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-accent-300/20 blur-3xl" />
      <Container className="relative">
        <nav className="mb-6 flex flex-wrap items-center gap-1 text-xs font-medium text-slate-500" aria-label="Breadcrumb">
          <Link to="/" className="hover:text-slate-900">Home</Link>
          {parent && (
            <>
              <ChevronRight className="size-3.5" />
              <span>{parent}</span>
            </>
          )}
          <ChevronRight className="size-3.5" />
          <span className="text-slate-900">{title}</span>
        </nav>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-serif-display text-5xl leading-[1.05] tracking-tight text-slate-900 md:text-6xl"
        >
          {title}
        </motion.h1>
      </Container>
    </section>
  )
}
