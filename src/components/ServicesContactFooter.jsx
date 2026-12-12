import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  CheckCircle2,
  Download,
  Globe,
  Layers,
  Mail,
  MessageCircle,
  Palette,
  PenTool,
  Phone,
  Send,
  Smartphone,
} from 'lucide-react'
import { SparkleStar } from './Decorations'

const SERVICES = [
  {
    title: 'UI/UX Design',
    description:
      'User research, wireframes, user flows, and usability-focused interface systems crafted in Figma & Adobe XD.',
    icon: Layers,
  },
  {
    title: 'App & Web Design',
    description:
      'Responsive mobile apps and high-converting websites tailored for seamless browsing and engaging interactions.',
    icon: Smartphone,
  },
  {
    title: 'Poster & Social Media Design',
    description:
      'Eye-catching promotional posters, campaign visuals, and social media graphics built to stop the scroll.',
    icon: Palette,
  },
  {
    title: 'Logo & Branding',
    description:
      'Clean visual identities, memorable marks, colour palettes, and typography guidelines that express your brand.',
    icon: PenTool,
  },
]

/**
 * Sections 6, 7 & 8: Services, Contact (with Formspree + mailto fallback, WhatsApp, Resume download), & Footer.
 */
export default function ServicesContactFooter({ siteConfig }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', botField: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'sent' | 'mailto'

  const formspreeEndpoint =
    import.meta.env.VITE_FORMSPREE_ID || siteConfig?.formspreeEndpoint || ''
  const socials = siteConfig?.socials || {}

  const encodeFormData = (data) =>
    Object.keys(data)
      .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`)
      .join('&')

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formData.name || 'Visitor'}`
    )
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    )
    return `mailto:saranesh650@gmail.com?subject=${subject}&body=${body}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // 1. Optional Formspree endpoint (if configured)
    if (formspreeEndpoint) {
      const endpointUrl = formspreeEndpoint.startsWith('http')
        ? formspreeEndpoint
        : `https://formspree.io/f/${formspreeEndpoint}`

      try {
        setStatus('sending')
        const res = await fetch(endpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message,
          }),
        })
        if (res.ok) {
          setStatus('sent')
          setFormData({ name: '', email: '', message: '', botField: '' })
          return
        }
      } catch {
        // Fall through cleanly
      }
    }

    // 2. Netlify Forms submission when hosted on a live Netlify domain (non-localhost)
    const isLocalhost =
      typeof window !== 'undefined' &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')

    if (!isLocalhost) {
      try {
        setStatus('sending')
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: encodeFormData({
            'form-name': 'contact',
            'bot-field': formData.botField,
            name: formData.name,
            email: formData.email,
            message: formData.message,
          }),
        })
        if (res.ok) {
          setStatus('sent')
          setFormData({ name: '', email: '', message: '', botField: '' })
          return
        }
      } catch {
        // Fall through to mailto fallback
      }
    }

    // 3. Clean mailto fallback (e.g. local dev or offline)
    setStatus('mailto')
    window.location.href = buildMailtoHref()
  }

  return (
    <>
      {/* SECTION 6: SERVICES */}
      <section id="services" className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="mb-12 text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#1E4FD8] shadow-sm">
              <SparkleStar size={14} color="#1E4FD8" />
              What I Do
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1F5C] sm:text-4xl lg:text-5xl">
              Services
            </h2>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((service, idx) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="designer-card flex flex-col justify-between p-6 transition-shadow hover:shadow-[0_24px_48px_-18px_rgba(30,79,216,0.2)]"
                >
                  <div>
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF1FF] text-[#1E4FD8]">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-lg font-extrabold text-[#0B1F5C]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#3B4A7A]">
                      {service.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: CONTACT */}
      <section id="contact" className="relative scroll-mt-24 px-4 py-16 sm:px-6 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="designer-card-lg relative overflow-hidden p-6 sm:p-10 lg:p-12">
            <SparkleStar className="absolute right-8 top-8" size={24} color="#7FA8FF" />

            <div className="grid gap-10 lg:grid-cols-12">
              {/* Left info column */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF1FF] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#1E4FD8]">
                    Get in Touch
                  </span>
                  <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1F5C] sm:text-4xl lg:text-5xl">
                    Let’s Work Together!
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#3B4A7A] sm:text-base">
                    Looking for a UI/UX designer or graphic designer for your next product, website, or visual campaign? Let’s talk!
                  </p>

                  {/* Direct contact methods */}
                  <div className="mt-7 space-y-3.5">
                    <a
                      href="mailto:saranesh650@gmail.com"
                      className="flex items-center gap-3.5 rounded-2xl bg-[#EAF1FF]/70 p-3.5 text-sm font-semibold text-[#0B1F5C] transition hover:bg-[#EAF1FF]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1E4FD8] shadow-sm">
                        <Mail className="h-4 w-4" />
                      </span>
                      <span className="break-all">saranesh650@gmail.com</span>
                    </a>

                    <a
                      href="tel:+918072084762"
                      className="flex items-center gap-3.5 rounded-2xl bg-[#EAF1FF]/70 p-3.5 text-sm font-semibold text-[#0B1F5C] transition hover:bg-[#EAF1FF]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#1E4FD8] shadow-sm">
                        <Phone className="h-4 w-4" />
                      </span>
                      <span>+91 8072084762</span>
                    </a>
                  </div>
                </div>

                {/* WhatsApp + Download Resume buttons */}
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="https://wa.me/918072084762"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#1E4FD8] px-5 py-3 text-xs font-bold text-white shadow-[0_12px_24px_-10px_rgba(30,79,216,0.6)] transition hover:bg-[#0B1F5C] sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Me
                  </a>

                  <a
                    href="/Saranesh_Resume.pdf"
                    download="Saranesh_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-full border border-[#1E4FD8]/30 bg-white px-5 py-3 text-xs font-bold text-[#0B1F5C] transition hover:border-[#1E4FD8] hover:text-[#1E4FD8] sm:text-sm"
                  >
                    <Download className="h-4 w-4 text-[#1E4FD8]" />
                    Download Resume
                  </a>
                </div>
              </div>

              {/* Right contact form (Netlify Forms + Formspree + mailto fallback) */}
              <div className="lg:col-span-7">
                <form
                  name="contact"
                  method="POST"
                  data-netlify="true"
                  netlify-honeypot="bot-field"
                  onSubmit={handleSubmit}
                  className="rounded-3xl bg-[#EAF1FF]/55 p-5 sm:p-7"
                >
                  <input type="hidden" name="form-name" value="contact" />
                  <p className="hidden">
                    <label>
                      Don’t fill this out:{' '}
                      <input
                        name="bot-field"
                        value={formData.botField}
                        onChange={(e) => setFormData({ ...formData, botField: e.target.value })}
                      />
                    </label>
                  </p>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1F5C]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        placeholder="e.g. Karthik"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-2xl border border-[#7FA8FF]/40 bg-white px-4 py-3 text-sm text-[#0B1F5C] placeholder:text-[#3B4A7A]/55 focus:border-[#1E4FD8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1F5C]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-2xl border border-[#7FA8FF]/40 bg-white px-4 py-3 text-sm text-[#0B1F5C] placeholder:text-[#3B4A7A]/55 focus:border-[#1E4FD8] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1F5C]"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell me about your app, website, or poster design project..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full resize-none rounded-2xl border border-[#7FA8FF]/40 bg-white px-4 py-3 text-sm text-[#0B1F5C] placeholder:text-[#3B4A7A]/55 focus:border-[#1E4FD8] focus:outline-none"
                    />
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="inline-flex items-center gap-2 rounded-full bg-[#1E4FD8] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_24px_-10px_rgba(30,79,216,0.65)] transition hover:bg-[#0B1F5C] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      {status === 'sending' ? 'Sending...' : 'Send Message'}
                    </button>

                    <a
                      href={buildMailtoHref()}
                      className="text-xs font-semibold text-[#1E4FD8] underline underline-offset-4 hover:text-[#0B1F5C]"
                    >
                      Or open directly in your email app
                    </a>
                  </div>

                  {status === 'sent' && (
                    <p className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1F5C] shadow-sm">
                      <CheckCircle2 className="h-4 w-4 text-[#1E4FD8]" />
                      Message received! Thank you—I will reply soon.
                    </p>
                  )}

                  {status === 'mailto' && (
                    <p className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1F5C] shadow-sm">
                      <CheckCircle2 className="h-4 w-4 text-[#1E4FD8]" />
                      Opening your email client addressed to saranesh650@gmail.com.
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: FOOTER */}
      <footer className="px-4 pb-10 pt-6 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 rounded-3xl border border-[#7FA8FF]/30 bg-white/80 px-6 py-6 backdrop-blur-sm sm:flex-row">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1F5C] text-sm font-extrabold text-white">
              S
            </span>
            <div>
              <p className="text-sm font-extrabold text-[#0B1F5C]">Saranesh</p>
              <p className="text-xs text-[#3B4A7A]">UI/UX &amp; Graphic Designer · Chennai, India</p>
            </div>
          </div>

          {/* Social Placeholders: Behance, LinkedIn, Instagram */}
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={socials.behance || 'https://www.behance.net/'}
              target="_blank"
              rel="noopener noreferrer"
              className="tool-chip inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-[#0B1F5C] transition hover:border-[#1E4FD8] hover:text-[#1E4FD8]"
            >
              <Layers className="h-3.5 w-3.5 text-[#1E4FD8]" />
              Behance
            </a>
            <a
              href={socials.linkedin || 'https://www.linkedin.com/'}
              target="_blank"
              rel="noopener noreferrer"
              className="tool-chip inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-[#0B1F5C] transition hover:border-[#1E4FD8] hover:text-[#1E4FD8]"
            >
              <Globe className="h-3.5 w-3.5 text-[#1E4FD8]" />
              LinkedIn
            </a>
            <a
              href={socials.instagram || 'https://www.instagram.com/'}
              target="_blank"
              rel="noopener noreferrer"
              className="tool-chip inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-[#0B1F5C] transition hover:border-[#1E4FD8] hover:text-[#1E4FD8]"
            >
              <Palette className="h-3.5 w-3.5 text-[#1E4FD8]" />
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
