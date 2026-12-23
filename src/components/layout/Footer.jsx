import { WEDDING_DATA } from '../../data/weddingData';

export default function Footer() {
  return (
    <footer className="relative z-20 border-t border-amber-300/15 py-10 px-4 text-center space-y-2 bg-black/40">
      <p className="text-xl text-amber-300" style={{ fontFamily: 'var(--font-display)' }}>
        {WEDDING_DATA.hashtag}
      </p>
      <p className="text-xs font-sans text-amber-100/65">
        {WEDDING_DATA.couple.names} · {WEDDING_DATA.dateDisplay} · {WEDDING_DATA.venue.name}
      </p>
      <p className="text-[11px] font-sans text-amber-300/60">
        Crafted with Royal Elegance by {WEDDING_DATA.studio}
      </p>
    </footer>
  );
}
