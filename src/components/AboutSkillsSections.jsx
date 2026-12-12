import { motion } from 'framer-motion'
import { Briefcase, GraduationCap, Languages, Sparkles } from 'lucide-react'
import { SparkleStar, ToolGlyph } from './Decorations'

const TIMELINE = [
  {
    period: 'Feb – May 2026',
    title: 'UI/UX Design Internship',
    place: 'Duhzine IT Solutions',
    type: 'work',
  },
  {
    period: 'Jul 2025 – Dec 2025',
    title: 'Master Program in UI/UX',
    place: 'FITA Academy',
    type: 'edu',
  },
  {
    period: '2022 – 2025',
    title: 'Bachelor of Computer Applications (BCA)',
    place: 'Agurchand Manmull Jain College',
    type: 'edu',
  },
]

const SKILL_GROUPS = [
  {
    group: 'UI/UX',
    description: 'Wireframing, user flows, design systems & interactive prototypes.',
    tools: ['Figma', 'Adobe XD'],
  },
  {
    group: 'Graphic',
    description: 'Posters, brand identity, social media creatives & vector visuals.',
    tools: ['Photoshop', 'Illustrator', 'Canva'],
  },
  {
    group: 'Code',
    description: 'Translating design specs into clean, responsive web layouts.',
    tools: ['HTML & CSS'],
  },
]

/**
 * Sections 2 & 3: About (Bento bio, S Monogram, Education/Internship Timeline) + Skills.
 */
export default function AboutSkillsSections() {
  return (
    <>
      {/* SECTION 2: ABOUT */}
      <section id="about" className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="mb-10 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#1E4FD8] shadow-sm">
                <SparkleStar size={14} color="#1E4FD8" />
                About Me
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1F5C] sm:text-4xl lg:text-5xl">
                Behind the Pixels
              </h2>
            </div>
            <p className="font-script text-3xl font-bold text-[#1E4FD8] sm:text-4xl">
              Let’s create something amazing!
            </p>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left column: Giant Monogram "S" (No person photo) + "Design · Create · Inspire" card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col gap-6 lg:col-span-5"
            >
              {/* Typographic Monogram Card */}
              <div className="designer-card-lg relative flex min-h-[290px] flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFFFFF] via-[#EAF1FF] to-[#DCE8FF] p-8 text-center">
                {/* Abstract decorative blobs/rings */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#7FA8FF]/25"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 rounded-full border-2 border-[#7FA8FF]/40"
                />
                <SparkleStar className="absolute right-8 top-8" size={22} color="#1E4FD8" />
                <SparkleStar className="absolute bottom-8 left-8" size={16} color="#7FA8FF" delay={0.8} />

                <div className="relative flex h-36 w-36 items-center justify-center rounded-[32px] bg-gradient-to-br from-[#1E4FD8] to-[#0B1F5C] shadow-[0_24px_45px_-14px_rgba(30,79,216,0.55)]">
                  <span className="text-7xl font-extrabold leading-none text-white select-none">
                    S
                  </span>
                </div>
                <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-[#0B1F5C]">
                  Saranesh · Chennai
                </p>
                <p className="mt-1 text-xs font-medium text-[#3B4A7A]">
                  UI/UX &amp; Graphic Designer
                </p>
              </div>

              {/* "Design · Create · Inspire" Bento Card */}
              <motion.div
                whileHover={{ y: -4 }}
                className="designer-card flex items-center justify-between bg-gradient-to-r from-[#0B1F5C] to-[#1E4FD8] p-6 text-white"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#DCE8FF]">
                    Design Philosophy
                  </span>
                  <p className="mt-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                    Design · Create · Inspire
                  </p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-[#EAF1FF]">
                  <Sparkles className="h-5 w-5" />
                </span>
              </motion.div>
            </motion.div>

            {/* Right column: Bio, Languages, and Education & Internship Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="designer-card-lg flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
            >
              {/* Bio */}
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-extrabold text-[#0B1F5C] sm:text-2xl">
                    Hello, I’m Saranesh
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF1FF] px-3.5 py-1 text-xs font-semibold text-[#1E4FD8]">
                    <Languages className="h-3.5 w-3.5" />
                    Tamil · English
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#3B4A7A] sm:text-base">
                  BCA graduate and UI/UX designer with a strong understanding of usability principles, user research and interface design. Skilled in designing user-friendly, engaging digital products while continuously learning new tools and design trends.
                </p>
              </div>

              {/* Education & Internship Timeline */}
              <div className="mt-8 border-t border-[#EAF1FF] pt-6">
                <p className="mb-4 text-xs font-bold uppercase tracking-widest text-[#1E4FD8]">
                  Education &amp; Experience
                </p>
                <div className="space-y-4">
                  {TIMELINE.map((item) => (
                    <div
                      key={item.title}
                      className="flex items-start gap-4 rounded-2xl bg-[#EAF1FF]/60 p-4 transition hover:bg-[#EAF1FF]"
                    >
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1E4FD8] shadow-sm">
                        {item.type === 'work' ? (
                          <Briefcase className="h-4 w-4" />
                        ) : (
                          <GraduationCap className="h-4 w-4" />
                        )}
                      </span>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-sm font-bold text-[#0B1F5C] sm:text-base">
                            {item.title}
                          </h4>
                          <span className="rounded-full bg-white px-3 py-0.5 text-[11px] font-bold text-[#1E4FD8]">
                            {item.period}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-[#3B4A7A] sm:text-sm">
                          {item.place}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SKILLS */}
      <section id="skills" className="relative scroll-mt-24 px-4 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="mb-10 text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#1E4FD8] shadow-sm">
              <SparkleStar size={14} color="#1E4FD8" />
              Design Toolkit
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1F5C] sm:text-4xl lg:text-5xl">
              Skills &amp; Tools
            </h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {SKILL_GROUPS.map((cat, idx) => (
              <motion.div
                key={cat.group}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="designer-card flex flex-col justify-between p-6 sm:p-7"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#EAF1FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E4FD8]">
                    {cat.group}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-[#3B4A7A]">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {cat.tools.map((tool) => (
                    <span
                      key={tool}
                      className="tool-chip inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-[#0B1F5C] sm:text-sm"
                    >
                      <ToolGlyph name={tool} className="h-6 w-6" />
                      {tool}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
