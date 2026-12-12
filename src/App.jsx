import { useEffect, useRef } from 'react'
import { MotionConfig, useReducedMotion } from 'framer-motion'
import Lenis from 'lenis'
import data from './data/projects.json'
import CustomCursor from './components/CustomCursor'
import { CornerBlobs } from './components/Decorations'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSkillsSections from './components/AboutSkillsSections'
import ProjectsSection from './components/ProjectsSection'
import GraphicsSection from './components/GraphicsSection'
import ServicesContactFooter from './components/ServicesContactFooter'

/**
 * Saranesh Portfolio — Ordered Single-Page Architecture:
 * 1. Hero -> 2. About -> 3. Skills -> 4. UI/UX Projects -> 5. Graphic Design -> 6. Services -> 7. Contact -> 8. Footer
 */
export default function App() {
  const prefersReduced = useReducedMotion()
  const lenisRef = useRef(null)

  useEffect(() => {
    if (prefersReduced) return

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    let rafId = 0
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [prefersReduced])

  const handleNavigate = (sectionId) => {
    const target = document.getElementById(sectionId)
    if (!target) return
    if (lenisRef.current && !prefersReduced) {
      lenisRef.current.scrollTo(target, { offset: -20 })
    } else {
      target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' })
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        <CustomCursor />
        <CornerBlobs />
        <Navbar onNavigate={handleNavigate} />

        <main>
          <HeroSection onNavigate={handleNavigate} />
          <AboutSkillsSections />
          <ProjectsSection projects={data.uiuxProjects} />
          <GraphicsSection graphics={data.graphics} />
          <ServicesContactFooter siteConfig={data.siteConfig} />
        </main>
      </div>
    </MotionConfig>
  )
}
