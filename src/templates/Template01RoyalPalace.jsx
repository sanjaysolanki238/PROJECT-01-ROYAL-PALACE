import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/Template01RoyalPalace.theme.css';
import { CinematicWeddingEffects } from '../components/effects/CinematicWeddingEffects';
import { EventDetailsDialog } from '../components/SharedControls';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import HeroSection from '../components/hero/HeroSection';
import FamilySection from '../components/sections/FamilySection';
import WeddingEventsSection from '../components/sections/WeddingEventsSection';
import VenueSection from '../components/sections/VenueSection';
import RSVPSection from '../components/sections/RSVPSection';
import WeddingReveal from '../components/reveal/WeddingReveal';
import MusicControls from '../components/controls/MusicControls';
import {
  useCountdown,
  useMotionPause,
  usePrefersReducedMotion,
  useRSVPForm,
} from '../hooks/useWeddingHooks';
import { useWeddingAudio } from '../utils/weddingAudio';

gsap.registerPlugin(ScrollTrigger);

export default function Template01RoyalPalace({ isEmbedded = false, onBack }) {
  const [doorsOpen, setDoorsOpen] = useState(false);
  const [heartOpened, setHeartOpened] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const rootRef = useRef(null);
  const countdown = useCountdown();
  const audio = useWeddingAudio();
  const { paused, togglePause } = useMotionPause();
  const reducedMotion = usePrefersReducedMotion();
  const rsvp = useRSVPForm('01-royal-palace');

  useEffect(() => {
    if (!doorsOpen || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.palace-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      gsap.to('.palace-parallax-bg', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '.palace-hero-stage',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [doorsOpen, reducedMotion]);

  const handleEnterPalace = () => {
    setHeartOpened(true);
    setDoorsOpen(true);
    if (!audio.isPlaying) audio.toggle();
  };

  return (
    <div
      ref={rootRef}
      className="royal-ivory-theme min-h-screen text-[#53152C] selection:bg-amber-400/30 overflow-x-clip relative isolate"
      style={{ fontFamily: 'var(--font-serif)' }}
    >
      <CinematicWeddingEffects paused={paused} className="fixed inset-0 z-10 pointer-events-none" />

      <WeddingReveal
        doorsOpen={doorsOpen}
        heartOpened={heartOpened}
        onHeartClick={() => setHeartOpened(true)}
        onEnter={handleEnterPalace}
      />

      <Header />
      <HeroSection doorsOpen={doorsOpen} countdown={countdown} />
      <FamilySection />
      <WeddingEventsSection paused={paused} onSelectEvent={setSelectedEvent} />
      <VenueSection />
      <RSVPSection rsvp={rsvp} />
      <Footer />

      <EventDetailsDialog event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      <MusicControls
        isEmbedded={isEmbedded}
        onBack={onBack}
        isPlaying={audio.isPlaying}
        onToggleAudio={audio.toggle}
        audioLabel={audio.presetLabel}
        motionPaused={paused}
        onToggleMotion={togglePause}
      />
    </div>
  );
}
