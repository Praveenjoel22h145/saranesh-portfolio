/**
 * Renders either a real uploaded screenshot (when `src` is provided in projects.json)
 * or a crisp theme-colored UI showcase placeholder displaying the project's name and layout.
 */
export default function ProjectMockup({
  project,
  screenIndex = 0,
  src = '',
  screenLabel = '',
  inModal = false,
}) {
  if (src) {
    return (
      <img
        src={src}
        alt={`${project.title}${screenLabel ? ` – ${screenLabel}` : ''}`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
    )
  }

  const variant = project.mockupVariant || 'food'
  const slideLabel = screenLabel || project.subtitle

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#EAF1FF] via-[#DCE8FF] to-[#C8DBFF] p-5 text-left select-none sm:p-6">
      {/* Subtle geometric background accents */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#7FA8FF]/25 blur-sm" />
      <div className="pointer-events-none absolute -bottom-12 -left-10 h-32 w-32 rounded-full bg-[#1E4FD8]/12" />

      {/* Top wireframe chrome header (right side kept clear for lightbox expand button) */}
      <div className="relative z-10 flex items-center justify-between gap-2 pr-11">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#1E4FD8] shadow-sm">
          <span className="h-2 w-2 rounded-full bg-[#1E4FD8]" />
          {slideLabel}
        </span>
      </div>

      {/* Center UI showcase frame tailored per project */}
      <div className="relative z-10 my-3 flex flex-1 items-center justify-center">
        {variant === 'food' && <FoodMockupCanvas screenIndex={screenIndex} />}
        {variant === 'brew' && <BrewMockupCanvas screenIndex={screenIndex} />}
        {variant === 'watchly' && <WatchlyMockupCanvas screenIndex={screenIndex} />}
        {variant === 'fitinity' && <FitinityMockupCanvas screenIndex={screenIndex} />}
      </div>

      {/* Bottom project nameplate + interactive hint */}
      <div className="relative z-10 flex items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#1E4FD8]">
            UI Showcase
          </p>
          <p className="text-lg font-extrabold leading-tight text-[#0B1F5C] sm:text-xl">
            {project.title}
          </p>
        </div>
        {!inModal && (
          <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#0B1F5C] shadow-sm">
            Click to preview
          </span>
        )}
      </div>
    </div>
  )
}

function FoodMockupCanvas({ screenIndex }) {
  const headings = ['Fresh Cravings', 'Order Summary', 'Live Delivery']
  return (
    <div className="grid w-full max-w-[300px] grid-cols-12 gap-2.5">
      <div className="col-span-7 rounded-2xl border border-[#7FA8FF]/40 bg-white/95 p-3 shadow-md">
        <div className="mb-2 flex items-center justify-between">
          <div className="h-2 w-12 rounded-full bg-[#1E4FD8]" />
          <div className="h-4 w-4 rounded-full bg-[#EAF1FF]" />
        </div>
        <p className="mb-2 text-[11px] font-bold text-[#0B1F5C]">
          {headings[screenIndex % headings.length]}
        </p>
        <div className="mb-2 h-14 rounded-xl bg-gradient-to-br from-[#1E4FD8] to-[#7FA8FF] p-2 text-white">
          <div className="h-2 w-10 rounded-full bg-white/80" />
          <div className="mt-1.5 h-2 w-16 rounded-full bg-white/50" />
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="h-9 rounded-lg bg-[#EAF1FF] p-1.5">
            <div className="h-2 w-8 rounded bg-[#7FA8FF]" />
          </div>
          <div className="h-9 rounded-lg bg-[#EAF1FF] p-1.5">
            <div className="h-2 w-8 rounded bg-[#1E4FD8]/40" />
          </div>
        </div>
      </div>
      <div className="col-span-5 flex flex-col justify-between rounded-2xl border border-[#7FA8FF]/40 bg-[#0B1F5C] p-3 text-white shadow-md">
        <div>
          <div className="h-2 w-10 rounded-full bg-[#7FA8FF]" />
          <div className="mt-2 h-8 rounded-lg bg-white/10" />
          <div className="mt-2 h-2 w-full rounded bg-white/25" />
          <div className="mt-1.5 h-2 w-3/4 rounded bg-white/20" />
        </div>
        <div className="rounded-full bg-[#1E4FD8] py-1.5 text-center text-[10px] font-bold">
          Checkout
        </div>
      </div>
    </div>
  )
}

function BrewMockupCanvas({ screenIndex }) {
  const headings = ['Your Daily Dose', 'Our Menu', 'Café Services']
  return (
    <div className="w-full max-w-[310px] rounded-2xl border border-[#7FA8FF]/45 bg-white/95 p-3 shadow-md">
      <div className="mb-2.5 flex items-center justify-between border-b border-[#EAF1FF] pb-2">
        <span className="text-[10px] font-extrabold tracking-tight text-[#0B1F5C]">
          BREW DISTRICT
        </span>
        <div className="flex gap-1">
          <span className="h-1.5 w-4 rounded-full bg-[#7FA8FF]" />
          <span className="h-1.5 w-4 rounded-full bg-[#DCE8FF]" />
          <span className="h-1.5 w-4 rounded-full bg-[#DCE8FF]" />
        </div>
      </div>
      <div className="grid grid-cols-12 items-center gap-2.5">
        <div className="col-span-7 space-y-1.5">
          <span className="inline-block rounded-full bg-[#EAF1FF] px-2 py-0.5 text-[9px] font-semibold text-[#1E4FD8]">
            Coffee Culture
          </span>
          <p className="text-xs font-extrabold text-[#0B1F5C]">
            {headings[screenIndex % headings.length]}
          </p>
          <div className="h-1.5 w-24 rounded-full bg-[#3B4A7A]/20" />
          <div className="pt-1">
            <span className="inline-block rounded-full bg-[#1E4FD8] px-2.5 py-0.5 text-[9px] font-semibold text-white">
              Order Online
            </span>
          </div>
        </div>
        <div className="col-span-5 flex h-20 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-[#0B1F5C] to-[#1E4FD8] p-2 text-white">
          <div className="h-8 w-8 rounded-full border-2 border-[#7FA8FF] bg-white/10" />
          <span className="mt-1.5 text-[8px] font-semibold tracking-wider text-[#DCE8FF]">
            ESPRESSO BAR
          </span>
        </div>
      </div>
    </div>
  )
}

function WatchlyMockupCanvas({ screenIndex }) {
  const headings = ['Chronograph Series', 'Minimal Luxury', 'Order Tracker']
  return (
    <div className="flex w-full max-w-[290px] items-center justify-center gap-3">
      <div className="flex h-36 w-28 flex-col justify-between rounded-2xl border border-[#7FA8FF]/45 bg-[#0B1F5C] p-3 text-white shadow-md">
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-bold tracking-wider text-[#7FA8FF]">WATCHLY</span>
          <span className="h-2 w-2 rounded-full bg-[#7FA8FF]" />
        </div>
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#7FA8FF] bg-white/10">
          <div className="h-6 w-0.5 rotate-45 rounded bg-white" />
        </div>
        <div className="h-5 rounded-full bg-[#1E4FD8] text-center text-[9px] font-semibold leading-5">
          Add to Cart
        </div>
      </div>
      <div className="flex h-32 w-32 flex-col justify-between rounded-2xl border border-[#7FA8FF]/45 bg-white/95 p-3 shadow-md">
        <div>
          <p className="text-[10px] font-extrabold text-[#0B1F5C]">
            {headings[screenIndex % headings.length]}
          </p>
          <div className="mt-2 space-y-1.5">
            <div className="h-2 w-full rounded-full bg-[#EAF1FF]" />
            <div className="h-2 w-4/5 rounded-full bg-[#DCE8FF]" />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-[#1E4FD8]">Wishlist</span>
          <span className="h-5 w-5 rounded-full bg-[#EAF1FF] text-center text-[10px] leading-5 text-[#1E4FD8]">
            ★
          </span>
        </div>
      </div>
    </div>
  )
}

function FitinityMockupCanvas({ screenIndex }) {
  const headings = ['Daily Goals', 'Custom Plan', 'Body Metrics']
  return (
    <div className="grid w-full max-w-[300px] grid-cols-12 gap-2.5">
      <div className="col-span-6 rounded-2xl border border-[#7FA8FF]/45 bg-white/95 p-3 shadow-md">
        <p className="text-[10px] font-extrabold text-[#0B1F5C]">
          {headings[screenIndex % headings.length]}
        </p>
        <div className="mt-2 flex items-end gap-1.5">
          <div className="h-7 w-3 rounded-t-md bg-[#DCE8FF]" />
          <div className="h-11 w-3 rounded-t-md bg-[#7FA8FF]" />
          <div className="h-14 w-3 rounded-t-md bg-[#1E4FD8]" />
          <div className="h-10 w-3 rounded-t-md bg-[#7FA8FF]" />
          <div className="h-12 w-3 rounded-t-md bg-[#0B1F5C]" />
        </div>
        <div className="mt-2 h-2 w-16 rounded-full bg-[#EAF1FF]" />
      </div>
      <div className="col-span-6 flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#1E4FD8] to-[#0B1F5C] p-3 text-white shadow-md">
        <div className="flex items-center justify-between">
          <span className="text-[9px] font-bold text-[#DCE8FF]">FITINITY</span>
          <span className="rounded-full bg-white/15 px-1.5 py-0.5 text-[8px]">PRO</span>
        </div>
        <div className="space-y-1.5">
          <div className="rounded-lg bg-white/15 px-2 py-1 text-[9px] font-semibold">
            Beginner · Int · Adv
          </div>
          <div className="rounded-lg bg-white/10 px-2 py-1 text-[9px]">
            Height & Weight
          </div>
        </div>
      </div>
    </div>
  )
}
