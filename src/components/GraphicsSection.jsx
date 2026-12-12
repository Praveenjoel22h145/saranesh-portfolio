import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { SparkleStar } from './Decorations'

/**
 * Graphic Design Masonry Gallery:
 * Displays all posters with equal visual importance and zero overlaid filenames, titles, or text.
 * Supports keyboard Esc / ArrowLeft / ArrowRight inside the lightbox.
 */
export default function GraphicsSection({ graphics }) {
  const [selectedIndex, setSelectedIndex] = useState(null)

  const closeLightbox = () => setSelectedIndex(null)
  const showNext = () => setSelectedIndex((prev) => (prev + 1) % graphics.length)
  const showPrev = () => setSelectedIndex((prev) => (prev - 1 + graphics.length) % graphics.length)

  useEffect(() => {
    if (selectedIndex === null) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight') setSelectedIndex((prev) => (prev + 1) % graphics.length)
      if (e.key === 'ArrowLeft')
        setSelectedIndex((prev) => (prev - 1 + graphics.length) % graphics.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedIndex, graphics.length])

  return (
    <section id="graphics" className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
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
              Visual Exploration
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1F5C] sm:text-4xl lg:text-5xl">
              Graphic Design
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#3B4A7A] sm:text-base">
            Selected posters and brand visuals crafted with bold typography, colour contrast, and print-ready composition. Click any poster to view full size.
          </p>
        </motion.div>

        {/* Clean Masonry Grid — Equal Importance, Zero Overlay Text or Titles */}
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {graphics.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              whileHover={{ y: -5 }}
              className="mb-6 break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={`Open poster ${idx + 1} in lightbox`}
                className="designer-card block w-full overflow-hidden p-2.5 transition-shadow duration-300 hover:shadow-[0_24px_50px_-16px_rgba(30,79,216,0.24)]"
              >
                <img
                  src={item.src}
                  alt={item.alt || `Poster ${idx + 1}`}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full rounded-[18px] object-cover"
                />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Poster Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && graphics[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Poster lightbox viewer"
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#0B1F5C]/85 p-4 backdrop-blur-md"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#0B1F5C] shadow-lg transition hover:bg-[#1E4FD8] hover:text-white sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous Arrow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                showPrev()
              }}
              aria-label="Previous poster"
              className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#0B1F5C] shadow-lg transition hover:bg-[#1E4FD8] hover:text-white sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Image Container */}
            <motion.div
              key={graphics[selectedIndex].id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] max-w-[90vw] overflow-hidden rounded-[24px] bg-white p-2 shadow-2xl"
            >
              <img
                src={graphics[selectedIndex].src}
                alt={graphics[selectedIndex].alt || `Poster ${selectedIndex + 1}`}
                className="max-h-[84vh] w-auto rounded-[18px] object-contain"
              />
            </motion.div>

            {/* Next Arrow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                showNext()
              }}
              aria-label="Next poster"
              className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#0B1F5C] shadow-lg transition hover:bg-[#1E4FD8] hover:text-white sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
