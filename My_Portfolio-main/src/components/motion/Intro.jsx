// One-time (per browser session) black curtain: monogram, a red line drawing,
// then the curtain lifts as the page underneath appears.
//
// CSS-driven on purpose. The previous version was a framer-motion client
// component, so the curtain could not start until React had hydrated and the
// hold timer could not start before that either: on a mid-range phone the
// overlay was still covering the page at ~5.5s. Everything here now runs off
// the CSS timeline from first paint, and the whole thing is over in ~1.25s.
// Repeat visits and reduced-motion visitors never see it (see globals.css).

export default function Intro({ children }) {
  return (
    <>
      {children}
      <div
        aria-hidden="true"
        className="intro-overlay fixed inset-0 z-[90] flex items-center justify-center bg-ink on-dark"
      >
        <div className="flex flex-col items-center">
          <div className="overflow-hidden pb-2">
            <span className="intro-mark block font-display text-7xl leading-none text-white sm:text-8xl">
              IM<span className="text-red">.</span>
            </span>
          </div>
          <span className="intro-rule mt-3 block h-px w-40 bg-red" />
          <span className="intro-name mt-4 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted-dark">
            Ibrahim Mohammed
          </span>
        </div>
        {/* No hydration needed: marks the curtain as seen on this visit. */}
        <script
          dangerouslySetInnerHTML={{ __html: "try{sessionStorage.setItem('intro-seen','1')}catch(e){}" }}
        />
      </div>
    </>
  )
}
