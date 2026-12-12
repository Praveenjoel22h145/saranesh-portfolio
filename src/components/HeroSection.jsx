import { motion } from 'framer-motion'
import { ArrowDownRight, MapPin, Sparkles } from 'lucide-react'
import { SparkleStar, ToolGlyph } from './Decorations'

const FLOATING_TOOLS = [
  { label: 'Figma', key: 'figma', pos: 'left-[4%] top-[22%] sm:left-[6%] sm:top-[22%]', delay: 0 },
  { label: 'Photoshop', short: 'Ps', key: 'photoshop', pos: 'right-[4%] top-[22%] sm:right-[6%] sm:top-[24%]', delay: 0.4 },
  { label: 'Illustrator', short: 'Ai', key: 'illustrator', pos: 'left-[5%] bottom-[20%] sm:left-[9%] sm:bottom-[20%]', delay: 0.8 },
  { label: 'Adobe XD', short: 'Xd', key: 'xd', pos: 'right-[5%] bottom-[22%] sm:right-[9%] sm:bottom-[20%]', delay: 1.1 },
  { label: 'Canva', key: 'canva', pos: 'left-[22%] top-[15%] hidden md:flex', delay: 0.6 },
]

/**
 * Hero Section:
 * Giant display typography "portfolio" layered with handwritten "Saranesh" script,
 * pills ("Chennai · 2026 Portfolio"), primary/secondary CTAs, and floating tool chips.
 */
export default function HeroSection({ onNavigate }) {
  const scrollTo = (id) => {
    if (onNavigate) onNavigate(id)
    else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] items-center justify-center overflow-hidden px-4 pb-16 pt-28 sm:px-6 sm:pt-32"
    >
      {/* Subtle architectural concentric rings behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#7FA8FF]/25 sm:h-[720px] sm:w-[720px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#1E4FD8]/15 sm:h-[500px] sm:w-[500px]"
      />

      {/* Sparkle Stars */}
      <SparkleStar className="absolute left-[14%] top-[24%]" size={26} color="#1E4FD8" delay={0} />
      <SparkleStar className="absolute right-[16%] top-[30%]" size={18} color="#7FA8FF" delay={0.7} />
      <SparkleStar className="absolute bottom-[18%] left-[22%]" size={20} color="#7FA8FF" delay={1.2} />
      <SparkleStar className="absolute bottom-[24%] right-[20%]" size={24} color="#1E4FD8" delay={0.4} />

      {/* Floating Tool Chips (Desktop & Tablet positioned orbit, mobile clean row fallback below) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mx-auto max-w-6xl hidden sm:block">
        {FLOATING_TOOLS.map((tool, i) => (
          <motion.div
            key={tool.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, i % 2 === 0 ? -10 : 10, 0],
            }}
            transition={{
              opacity: { duration: 0.5, delay: 0.25 + i * 0.08 },
              scale: { duration: 0.5, delay: 0.25 + i * 0.08 },
              y: { duration: 4.5 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: tool.delay },
            }}
            className={`tool-chip absolute ${tool.pos} flex items-center gap-2 px-3.5 py-2`}
          >
            <ToolGlyph name={tool.key} className="h-7 w-7" />
            <span className="text-xs font-bold text-[#0B1F5C]">{tool.label}</span>
          </motion.div>
        ))}
      </div>

      {/* Center Editorial Typography Stage */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        {/* Top Metadata Pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-6 flex flex-wrap items-center justify-center gap-2.5"
        >
          <span className="tool-chip inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-[#0B1F5C]">
            <MapPin className="h-3.5 w-3.5 text-[#1E4FD8]" />
            Chennai
          </span>
          <span className="tool-chip inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-[#1E4FD8]">
            <Sparkles className="h-3.5 w-3.5" />
            2026 Portfolio
          </span>
        </motion.div>

        {/* Huge name display wordmark using the bold navy portfolio typography */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="relative my-2 flex flex-col items-center select-none"
        >
          <h1
            aria-label="Saranesh UI/UX and Graphic Design Portfolio"
            className="text-[4.1rem] font-extrabold leading-[0.95] tracking-[-0.045em] text-[#0B1F5C] sm:text-[7.2rem] md:text-[9.2rem] lg:text-[10.8rem]"
          >
            Saranesh
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-5 text-base font-semibold tracking-wide text-[#3B4A7A] sm:text-xl"
        >
          UI/UX Designer <span className="mx-1.5 text-[#1E4FD8]">·</span> Graphic Designer
        </motion.p>

        {/* Short positioning line */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28 }}
          className="mt-3 max-w-xl text-sm leading-relaxed text-[#3B4A7A] sm:text-base"
        >
          Crafting intuitive digital products, engaging mobile prototypes, and standout brand visuals with thoughtful usability and modern aesthetics.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.36 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className="inline-flex items-center gap-2 rounded-full bg-[#1E4FD8] px-7 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-10px_rgba(30,79,216,0.65)] transition hover:-translate-y-0.5 hover:bg-[#0B1F5C]"
          >
            View Projects
            <ArrowDownRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="inline-flex items-center gap-2 rounded-full border border-[#7FA8FF]/60 bg-white/95 px-7 py-3.5 text-sm font-bold text-[#0B1F5C] shadow-sm transition hover:-translate-y-0.5 hover:border-[#1E4FD8] hover:text-[#1E4FD8]"
          >
            Hire Me
          </button>
        </motion.div>

        {/* Mobile compact tool strip (visible only on < sm where orbiting chips are hidden) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.42 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:hidden"
        >
          {FLOATING_TOOLS.map((tool) => (
            <div key={tool.label} className="tool-chip flex items-center gap-1.5 px-3 py-1.5">
              <ToolGlyph name={tool.key} className="h-5 w-5" />
              <span className="text-[11px] font-bold text-[#0B1F5C]">{tool.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
