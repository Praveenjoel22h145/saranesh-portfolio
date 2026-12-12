import { motion } from 'framer-motion'

/**
 * 4-point sparkle star accent matching the soft designer portfolio aesthetic.
 */
export function SparkleStar({ className = '', size = 22, color = '#1E4FD8', delay = 0 }) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      animate={{
        scale: [1, 1.18, 1],
        rotate: [0, 8, 0],
        opacity: [0.75, 1, 0.75],
      }}
      transition={{
        duration: 4.5,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    >
      <path
        d="M12 1.5C12.7 7.6 16.4 11.3 22.5 12C16.4 12.7 12.7 16.4 12 22.5C11.3 16.4 7.6 12.7 1.5 12C7.6 11.3 11.3 7.6 12 1.5Z"
        fill={color}
      />
    </motion.svg>
  )
}

/**
 * Soft wavy corner blue blobs layered cleanly behind sections.
 */
export function CornerBlobs() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Top-left wavy blue blob */}
      <motion.svg
        viewBox="0 0 600 600"
        className="absolute -left-36 -top-36 h-[420px] w-[420px] opacity-55 sm:h-[540px] sm:w-[540px]"
        animate={{ y: [0, 14, 0], x: [0, 8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M447.8,108.5C511.2,175.4,548.5,274.3,517.8,356.5C487.1,438.7,388.4,504.2,288.2,520.9C188,537.6,86.3,505.5,48.9,432.5C11.5,359.5,38.4,245.5,97.5,163.3C156.6,81.1,247.9,30.7,329.8,40.4C411.7,50.1,384.4,41.6,447.8,108.5Z"
          fill="url(#blobGrad1)"
        />
        <defs>
          <linearGradient id="blobGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7FA8FF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#C4D8FF" stopOpacity="0.18" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Top-right airy curve */}
      <motion.svg
        viewBox="0 0 600 600"
        className="absolute -right-40 top-10 h-[380px] w-[380px] opacity-45 sm:h-[520px] sm:w-[520px]"
        animate={{ y: [0, -16, 0], x: [0, -10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <path
          d="M459.4,132.7C515.1,208.1,526.2,324.4,475.1,403.5C424,482.6,310.7,524.5,209.6,500.4C108.5,476.3,19.6,386.2,15.3,290.1C11,194,91.3,91.9,192.3,54.7C293.3,17.5,403.7,57.3,459.4,132.7Z"
          fill="url(#blobGrad2)"
        />
        <defs>
          <linearGradient id="blobGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E4FD8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#7FA8FF" stopOpacity="0.34" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Subtle mid-page thin curved ribbon line */}
      <svg
        viewBox="0 0 1440 280"
        fill="none"
        className="absolute left-0 top-[42%] w-full opacity-35"
        preserveAspectRatio="none"
      >
        <path
          d="M-60 220 C 280 80, 560 260, 920 120 C 1180 20, 1340 160, 1500 90"
          stroke="#7FA8FF"
          strokeWidth="1.6"
          strokeDasharray="6 8"
        />
      </svg>

      {/* Bottom-left wavy glow */}
      <motion.svg
        viewBox="0 0 500 500"
        className="absolute -bottom-32 -left-24 h-[360px] w-[360px] opacity-40 sm:h-[460px] sm:w-[460px]"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M398,125Q438,250,355,346Q272,442,153,395Q34,348,49,215Q64,82,211,48Q358,14,398,125Z"
          fill="#7FA8FF"
          fillOpacity="0.24"
        />
      </motion.svg>
    </div>
  )
}

/**
 * Crisp custom monochrome/branded pill marks for design tools (Figma, Ps, Ai, Xd, Canva, HTML & CSS).
 */
export function ToolGlyph({ name, className = 'h-7 w-7' }) {
  const key = name.toLowerCase()

  if (key.includes('figma')) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-lg bg-[#0B1F5C] text-white ${className}`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
          <path d="M8.5 4h3.5v5H8.5a2.5 2.5 0 0 1 0-5Z" fill="#7FA8FF" />
          <path d="M12 4h3.5a2.5 2.5 0 0 1 0 5H12V4Z" fill="#FFFFFF" />
          <path d="M8.5 9.5H12v5H8.5a2.5 2.5 0 0 1 0-5Z" fill="#B7CEFF" />
          <circle cx="14.5" cy="12" r="2.5" fill="#7FA8FF" />
          <path d="M8.5 15H12v2.5a2.5 2.5 0 1 1-3.5-2.5Z" fill="#FFFFFF" />
        </svg>
      </span>
    )
  }

  if (key.includes('photoshop') || key === 'ps') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-lg bg-[#0B1F5C] text-[11px] font-extrabold tracking-tight text-[#7FA8FF] ${className}`}
        aria-hidden="true"
      >
        Ps
      </span>
    )
  }

  if (key.includes('illustrator') || key === 'ai') {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-lg bg-[#0B1F5C] text-[11px] font-extrabold tracking-tight text-[#7FA8FF] ${className}`}
        aria-hidden="true"
      >
        Ai
      </span>
    )
  }

  if (key.includes('xd')) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-lg bg-[#1E4FD8] text-[11px] font-extrabold tracking-tight text-white ${className}`}
        aria-hidden="true"
      >
        Xd
      </span>
    )
  }

  if (key.includes('canva')) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-lg bg-gradient-to-br from-[#1E4FD8] to-[#7FA8FF] text-[12px] font-extrabold text-white ${className}`}
        aria-hidden="true"
      >
        C
      </span>
    )
  }

  return (
    <span
      className={`inline-flex items-center justify-center rounded-lg bg-[#EAF1FF] text-[10px] font-extrabold text-[#1E4FD8] ${className}`}
      aria-hidden="true"
    >
      &lt;/&gt;
    </span>
  )
}
