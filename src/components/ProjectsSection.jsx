import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Layers,
  Loader2,
  Maximize2,
  Monitor,
  Play,
  X,
} from 'lucide-react'
import { SparkleStar, ToolGlyph } from './Decorations'
import ProjectMockup from './ProjectMockup'

/**
 * UI/UX Projects Showcase Section with interactive Figma Embed preview modal + fallback screen mockups.
 */
export default function ProjectsSection({ projects }) {
  const [activeProject, setActiveProject] = useState(null)
  const [previewMode, setPreviewMode] = useState('figma') // 'figma' | 'screens'
  const [screenIndex, setScreenIndex] = useState(0)
  const [iframeLoaded, setIframeLoaded] = useState(false)

  const openLightbox = (project) => {
    setActiveProject(project)
    setPreviewMode(project.figmaUrl ? 'figma' : 'screens')
    setScreenIndex(0)
    setIframeLoaded(false)
  }

  const closeLightbox = () => {
    setActiveProject(null)
    setScreenIndex(0)
    setIframeLoaded(false)
  }

  useEffect(() => {
    if (!activeProject) return
    const screensCount = activeProject.screens?.length || 1

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox()
      if (previewMode === 'screens') {
        if (e.key === 'ArrowRight') setScreenIndex((prev) => (prev + 1) % screensCount)
        if (e.key === 'ArrowLeft')
          setScreenIndex((prev) => (prev - 1 + screensCount) % screensCount)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeProject, previewMode])

  const buildFigmaEmbedUrl = (project) => {
    const targetUrl =
      (project.isPrototype && project.prototypeUrl) || project.figmaUrl || ''
    if (!targetUrl) return ''
    return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(targetUrl)}`
  }

  return (
    <section id="projects" className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#1E4FD8] shadow-sm">
              <SparkleStar size={14} color="#1E4FD8" />
              Case Studies
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1F5C] sm:text-4xl lg:text-5xl">
              UI/UX Projects
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#3B4A7A] sm:text-base">
            User-centered interfaces and interactive Figma prototypes crafted around clarity, visual hierarchy, and smooth flows.
          </p>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="designer-card-lg group flex flex-col overflow-hidden p-5 transition-shadow duration-300 hover:shadow-[0_28px_60px_-18px_rgba(30,79,216,0.22)] sm:p-7"
            >
              {/* Clickable Cover Preview -> Interactive Figma Preview Lightbox */}
              <button
                type="button"
                onClick={() => openLightbox(project)}
                className="relative mb-6 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#7FA8FF]/30 text-left transition-transform duration-300 group-hover:scale-[1.01]"
                aria-label={`Open ${project.title} Figma preview`}
              >
                <ProjectMockup project={project} src={project.coverImage} />
                <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0B1F5C] shadow-sm transition group-hover:bg-[#1E4FD8] group-hover:text-white">
                  <Maximize2 className="h-4 w-4" />
                </span>
              </button>

              {/* Title & Category */}
              <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="inline-block rounded-full bg-[#EAF1FF] px-3 py-1 text-xs font-semibold text-[#1E4FD8]">
                    {project.category}
                  </span>
                  <h3 className="mt-2 text-2xl font-extrabold text-[#0B1F5C]">
                    {project.title}
                  </h3>
                  {project.tagline && (
                    <p className="mt-0.5 font-script text-xl font-bold text-[#1E4FD8]">
                      “{project.tagline}”
                    </p>
                  )}
                </div>
              </div>

              {/* Overview */}
              <p className="mb-5 text-sm leading-relaxed text-[#3B4A7A] sm:text-[15px]">
                {project.overview}
              </p>

              {/* Key Features */}
              <div className="mb-4">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0B1F5C]">
                  {project.featuresTitle || 'Key Features'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.features.map((feat) => (
                    <span
                      key={feat}
                      className="rounded-full border border-[#7FA8FF]/30 bg-[#EAF1FF]/75 px-3 py-1 text-xs font-medium text-[#0B1F5C]"
                    >
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Design Highlights & Focus */}
              <div className="mb-6">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0B1F5C]">
                  {project.highlightsTitle || 'Design Highlights'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.highlights.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-[#3B4A7A] ring-1 ring-[#DCE8FF]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom bar: Tools + Figma / Prototype Buttons */}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#EAF1FF] pt-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-[#3B4A7A]">Tools:</span>
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF1FF] px-3 py-1 text-xs font-bold text-[#0B1F5C]"
                    >
                      <ToolGlyph name={tool} className="h-4 w-4 rounded" />
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={project.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#1E4FD8]/30 bg-white px-4 py-2 text-xs font-bold text-[#1E4FD8] transition hover:border-[#1E4FD8] hover:bg-[#EAF1FF]"
                  >
                    View Figma
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>

                  {project.isPrototype && project.prototypeUrl && (
                    <a
                      href={project.prototypeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#1E4FD8] px-4 py-2 text-xs font-bold text-white shadow-[0_10px_20px_-8px_rgba(30,79,216,0.55)] transition hover:bg-[#0B1F5C]"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      Play Prototype
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Live Figma Embed & Multi-screen Preview Lightbox Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.title} Figma preview`}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0B1F5C]/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-[28px] bg-white p-5 shadow-2xl sm:p-7"
            >
              {/* Modal Top Bar */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1E4FD8]">
                    {activeProject.category}
                  </span>
                  <h3 className="text-xl font-extrabold text-[#0B1F5C] sm:text-2xl">
                    {activeProject.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {/* Switch between Live Figma Embed & Screen Overview */}
                  {activeProject.figmaUrl && (
                    <div className="inline-flex rounded-full bg-[#EAF1FF] p-1">
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewMode('figma')
                          setIframeLoaded(false)
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                          previewMode === 'figma'
                            ? 'bg-[#1E4FD8] text-white shadow-sm'
                            : 'text-[#0B1F5C] hover:text-[#1E4FD8]'
                        }`}
                      >
                        <Monitor className="h-3.5 w-3.5" />
                        Figma Live
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewMode('screens')}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold transition ${
                          previewMode === 'screens'
                            ? 'bg-[#1E4FD8] text-white shadow-sm'
                            : 'text-[#0B1F5C] hover:text-[#1E4FD8]'
                        }`}
                      >
                        <Layers className="h-3.5 w-3.5" />
                        Screens
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={closeLightbox}
                    aria-label="Close project preview"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF1FF] text-[#0B1F5C] transition hover:bg-[#1E4FD8] hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Preview Stage */}
              <div className="relative h-[62vh] min-h-[340px] w-full overflow-hidden rounded-2xl border border-[#DCE8FF] bg-[#EAF1FF]/40">
                {previewMode === 'figma' && buildFigmaEmbedUrl(activeProject) ? (
                  <>
                    {!iframeLoaded && (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#EAF1FF]/90 text-[#0B1F5C]">
                        <Loader2 className="h-7 w-7 animate-spin text-[#1E4FD8]" />
                        <p className="text-xs font-semibold text-[#3B4A7A]">
                          Loading interactive Figma design...
                        </p>
                      </div>
                    )}
                    <iframe
                      title={`${activeProject.title} Figma design`}
                      src={buildFigmaEmbedUrl(activeProject)}
                      allowFullScreen
                      onLoad={() => setIframeLoaded(true)}
                      className="h-full w-full border-0"
                    />
                  </>
                ) : (
                  <ProjectMockup
                    project={activeProject}
                    screenIndex={screenIndex}
                    src={activeProject.screens?.[screenIndex]?.image || ''}
                    screenLabel={activeProject.screens?.[screenIndex]?.label || ''}
                    inModal
                  />
                )}
              </div>

              {/* Bottom Controls */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                {previewMode === 'screens' ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const count = activeProject.screens?.length || 1
                        setScreenIndex((prev) => (prev - 1 + count) % count)
                      }}
                      aria-label="Previous screen"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF1FF] text-[#0B1F5C] transition hover:bg-[#1E4FD8] hover:text-white"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <span className="text-xs font-semibold text-[#3B4A7A]">
                      Screen {screenIndex + 1} of {activeProject.screens?.length || 1} —{' '}
                      <strong className="text-[#0B1F5C]">
                        {activeProject.screens?.[screenIndex]?.label || activeProject.title}
                      </strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const count = activeProject.screens?.length || 1
                        setScreenIndex((prev) => (prev + 1) % count)
                      }}
                      aria-label="Next screen"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF1FF] text-[#0B1F5C] transition hover:bg-[#1E4FD8] hover:text-white"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <p className="text-xs font-medium text-[#3B4A7A]">
                    Tip: Pan, zoom, or click through the Figma preview above. If a file is private, click{' '}
                    <strong className="text-[#0B1F5C]">Screens</strong> or open directly in Figma.
                  </p>
                )}

                <a
                  href={activeProject.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#1E4FD8] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0B1F5C]"
                >
                  Open in Figma
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
