import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { WEDDING_DATA } from '../../data/weddingData';
import { OptimizedImage } from '../SharedControls';
import Countdown from '../countdown/Countdown';

export default function HeroSection({ doorsOpen, countdown }) {
  return (
    <header className="palace-hero-stage relative min-h-[92vh] flex items-center justify-center overflow-hidden">
      <div className="palace-parallax-bg absolute inset-0">
        <OptimizedImage
          src={WEDDING_DATA.couple.heroImage}
          alt={`${WEDDING_DATA.couple.names} — ${WEDDING_DATA.venue.name}`}
          priority={true}
          className="w-full h-full object-cover opacity-55 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#14060A]/80 via-[#14060A]/45 to-[#14060A]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={doorsOpen ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1, delay: 0.35 }}
        className="relative z-20 max-w-4xl mx-auto px-5 py-16 text-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-300/35 bg-[#1C080D]/80 text-amber-200 text-xs font-sans uppercase tracking-[0.3em] mb-6">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>Royal Wedding Invitation</span>
        </div>

        <p className="text-lg sm:text-xl text-amber-200/90 italic mb-3">
          {WEDDING_DATA.mangalikPhrase}
        </p>

        <h1
          className="text-[clamp(1.65rem,8vw,2.35rem)] sm:text-[4.25rem] lg:text-[5.5rem] text-[#FFFDF7] leading-[1.05] uppercase drop-shadow-[0_8px_30px_rgba(0,0,0,0.8)]"
          style={{ fontFamily: 'var(--font-bodoni)', fontWeight: 400, letterSpacing: '0.055em' }}
        >
          <span className="block whitespace-nowrap">{WEDDING_DATA.bride.fullName}</span>
          <span className="block text-2xl sm:text-3xl text-amber-300 my-2 font-normal italic" style={{ fontFamily: 'var(--font-script)' }}>
            weds
          </span>
          <span className="block whitespace-nowrap">{WEDDING_DATA.groom.fullName}</span>
        </h1>

        <p className="mt-6 text-base sm:text-lg text-amber-100/85 max-w-2xl mx-auto leading-relaxed">
          {WEDDING_DATA.couple.introQuote}
        </p>

        <div className="mt-8 mx-auto grid w-[calc(100%-1rem)] max-w-2xl grid-cols-1 items-center rounded-2xl border border-amber-300/30 bg-[#1B070C]/85 px-5 py-4 text-left backdrop-blur-md sm:w-auto sm:grid-cols-[minmax(150px,1fr)_1px_minmax(260px,1fr)] sm:px-6 sm:py-4">
          <div className="min-w-0 px-1 sm:px-4">
            <p className="text-[10px] font-sans uppercase tracking-[0.25em] text-amber-300/80">Auspicious Date</p>
            <p className="text-base sm:text-lg font-semibold text-white">{WEDDING_DATA.dateDisplay}</p>
          </div>
          <div className="my-3 h-px w-full bg-amber-300/25 sm:my-0 sm:h-10 sm:w-px" />
          <div className="min-w-0 px-1 sm:px-4">
            <p className="text-[10px] font-sans uppercase tracking-[0.25em] text-amber-300/80">Royal Palace Venue</p>
            <p className="text-base sm:text-lg font-semibold text-white break-words leading-snug">{WEDDING_DATA.venue.name}</p>
          </div>
        </div>

        <Countdown countdown={countdown} />
      </motion.div>
    </header>
  );
}
