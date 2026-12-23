import { MapPin } from 'lucide-react';
import { WEDDING_DATA } from '../../data/weddingData';

export default function VenueSection() {
  return (
    <section id="venue-01" className="palace-reveal relative z-20 max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="grid lg:grid-cols-12 gap-8 items-center rounded-3xl border border-amber-300/30 bg-[#1B070C]/90 overflow-hidden shadow-2xl">
        <div className="lg:col-span-6 h-72 sm:h-80 lg:h-full min-h-[320px] p-3 sm:p-4 lg:p-5">
          <div className="relative h-full w-full overflow-hidden rounded-2xl border border-amber-300/55 bg-[#14060A] shadow-[0_10px_35px_rgba(212,175,55,0.12)]">
            <iframe
              src="https://www.google.com/maps?q=ParamShi%20Palace%20Marriage%20Garden&z=15&output=embed"
              title="ParamShi Palace Marriage Garden location on Google Maps"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-full w-full border-0"
              allowFullScreen
            />
            <a
              href="https://www.google.com/maps/search/?api=1&query=ParamShi+Palace+Marriage+Garden"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open ParamShi Palace Marriage Garden in Google Maps"
              className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full border border-amber-300/70 bg-[#14060A]/95 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-amber-200 shadow-lg backdrop-blur-sm hover:bg-[#53152C] hover:text-white transition"
            >
              <MapPin className="h-3.5 w-3.5" />
              Open Map
            </a>
          </div>
        </div>
        <div className="lg:col-span-6 p-7 sm:p-10 space-y-5">
          <p className="text-xs font-sans uppercase tracking-[0.3em] text-amber-300">Destination Sanctuary</p>
          <h2 className="text-3xl sm:text-4xl text-white" style={{ fontFamily: 'var(--font-display)' }}>
            <a href={WEDDING_DATA.venue.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4 transition">
              {WEDDING_DATA.venue.name}
            </a>
          </h2>
          <p className="text-sm sm:text-base text-amber-100/80 leading-relaxed">{WEDDING_DATA.venue.directionsNote}</p>
          <div className="text-xs font-sans text-amber-200/80 space-y-1">
            <p>{WEDDING_DATA.venue.addressLine}</p>
            <p>Celebration Dates: {WEDDING_DATA.venue.dates}</p>
          </div>
          <a href={WEDDING_DATA.venue.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-amber-300 to-amber-500 text-[#18070B] font-sans font-bold text-xs uppercase tracking-[0.2em] shadow-lg hover:brightness-105 transition">
            <MapPin className="w-4 h-4" />
            <span>Open in Google Maps</span>
          </a>
        </div>
      </div>
    </section>
  );
}
