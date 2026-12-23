import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Maximize2 } from 'lucide-react';
import { WEDDING_DATA } from '../../data/weddingData';

export default function WeddingEventsSection({ paused, onSelectEvent }) {
  return (
    <section id="schedule-01" className="relative z-20 bg-[#180509] py-20 px-4 sm:px-8 border-y border-amber-300/20">
      <div className="max-w-5xl mx-auto text-center mb-14 space-y-3">
        <p className="text-[11px] font-sans uppercase tracking-[0.35em] text-amber-300">Royal Wedding Itinerary · {WEDDING_DATA.festivalDates}</p>
        <h2 className="text-3xl sm:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-[#FFF0BE] via-[#E5BE67] to-[#D4A03E]" style={{ fontFamily: 'var(--font-display)' }}>Six Sacred Royal Celebrations</h2>
      </div>
      <div className="max-w-5xl mx-auto space-y-16">
        {WEDDING_DATA.events.map((ev, idx) => (
          <motion.article key={ev.id} initial={{ opacity: 0, y: 40, scale: 0.97 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }} className="group rounded-t-[130px] sm:rounded-t-[230px] rounded-b-3xl border-2 border-amber-300/55 bg-gradient-to-b from-[#2A0912] via-[#1B060B] to-[#110306] shadow-[0_18px_65px_rgba(0,0,0,0.7),0_0_45px_rgba(212,175,55,0.18)] overflow-hidden">
            <div className="p-3 sm:p-5 bg-black/35 border-b border-amber-300/30">
              <div className="overflow-hidden rounded-t-[118px] sm:rounded-t-[210px] rounded-b-2xl border-2 border-amber-300/60">
                <img src={ev.image} alt={`${ev.title} — ${ev.date} at ${ev.time}`} loading={idx === 0 ? 'eager' : 'lazy'} className={`w-full h-auto block transition-transform duration-1000 group-hover:scale-[1.03] ${paused ? '' : 'animate-kenburns'}`} />
              </div>
            </div>
            <div className="p-6 sm:p-10 md:p-12 text-center flex flex-col items-center space-y-4 max-w-3xl mx-auto">
              <div className="flex flex-wrap items-center justify-center gap-3">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#120407]/90 border border-amber-300/50 text-amber-200 text-xs font-mono uppercase tracking-wider"><Calendar className="w-3.5 h-3.5" /> {ev.date}</span>
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#120407]/90 border border-amber-300/50 text-amber-200 text-xs font-mono font-bold"><Clock className="w-3.5 h-3.5" /> {ev.time}</span>
              </div>
              <h3 className="text-4xl sm:text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FFF3C4] via-[#E8BE67] to-[#D4A03E]" style={{ fontFamily: 'var(--font-display)' }}>{ev.title}</h3>
              <p className="text-sm sm:text-lg font-sans text-amber-100/85 leading-relaxed">{ev.description}</p>
              <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-sans font-semibold px-4 py-2 rounded-full bg-black/45 border border-amber-300/40 text-amber-200">
                {ev.mapsUrl ? (
                  <a href={ev.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:underline underline-offset-4 transition"><MapPin className="w-4 h-4 shrink-0" /> Venue: {ev.location || WEDDING_DATA.venue.name}</a>
                ) : (
                  <><MapPin className="w-4 h-4 shrink-0" /> Venue: {ev.location || WEDDING_DATA.venue.name}</>
                )}
              </p>
              <motion.button type="button" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }} onClick={() => onSelectEvent(ev)} className="mt-2 inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#FFF0BE] via-[#E5BE67] to-[#D4A03E] text-[#180509] text-xs sm:text-sm font-sans font-bold uppercase tracking-[0.2em] shadow-[0_8px_30px_rgba(243,210,122,0.3)] cursor-pointer">
                <Maximize2 className="w-4 h-4" /> Open Full-Screen Event
              </motion.button>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
