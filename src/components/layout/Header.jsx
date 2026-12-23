import { WEDDING_DATA } from '../../data/weddingData';

export default function Header() {
  return (
    <nav className="relative z-30 border-b border-amber-300/15 bg-[#14060A]/85 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-3 text-xs font-sans">
        <span
          className="shrink-0 text-[10px] sm:text-xs tracking-[0.16em] sm:tracking-[0.25em] text-amber-300 uppercase font-semibold whitespace-nowrap"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {WEDDING_DATA.couple.shortNames}
        </span>
        <div className="hidden md:flex items-center gap-6 text-amber-100/80">
          <a href="#family-01" className="hover:text-amber-300 transition">Family</a>
          <a href="#schedule-01" className="hover:text-amber-300 transition">Events</a>
          <a href="#venue-01" className="hover:text-amber-300 transition">Venue</a>
          <a href="#rsvp-01" className="hover:text-amber-300 transition">RSVP</a>
        </div>
        <a
          href="https://www.spdphotography.in/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="SPD Photography"
          className="shrink-0 inline-flex items-center justify-end transition duration-300 hover:drop-shadow-[0_0_8px_rgba(245,229,184,0.75)]"
        >
          <img
            src="/spd-photography-logo.png"
            alt="SPD Photography"
            className="h-10 sm:h-[50px] w-auto max-w-[130px] object-contain"
          />
        </a>
      </div>
    </nav>
  );
}
