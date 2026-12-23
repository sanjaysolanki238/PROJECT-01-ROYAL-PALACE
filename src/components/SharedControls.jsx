import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  X,
  Volume2,
  VolumeX,
  Pause,
  Play,
  ArrowLeft,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  MapPin,
  Calendar,
  Clock,
  Sparkles,
} from 'lucide-react';
import { WEDDING_DATA, buildWhatsAppUrl } from '../data/weddingData';

/**
 * Smart portrait framing helper so vertical wedding portraits never clip faces/crowns.
 */
export function getSmartObjectPos(src) {
  if (typeof src !== 'string' || !src.includes('/images/gour/')) return undefined;
  if (src.includes('couple-2')) return '50% 35%';
  if (src.includes('pheres') || src.includes('sangeet') || src.includes('ganesh-pujan')) return '50% 26%';
  if (src.includes('baarat') || src.includes('reception') || src.includes('mata-pujan')) return '50% 24%';
  return '50% 20%';
}

/**
 * Optimized image component adhering to Core Web Vitals best practices:
 * - priority=true sets fetchpriority="high" & loading="eager" (never lazy-load LCP)
 * - priority=false sets loading="lazy"
 */
export function OptimizedImage({
  src,
  alt,
  className = '',
  priority = false,
  width,
  height,
  style,
}) {
  const smartPos = getSmartObjectPos(src);
  const finalStyle =
    smartPos && (!style || !style.objectPosition)
      ? { objectPosition: smartPos, ...style }
      : style;

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
      className={className}
      style={finalStyle}
    />
  );
}

/**
 * Accessible native <dialog> full-screen lightbox with zoom & browser Fullscreen API toggle.
 */
export function GalleryLightbox({
  images,
  activeIndex,
  onClose,
  onPrev,
  onNext,
  accentClass = 'text-amber-300',
}) {
  const dialogRef = useRef(null);
  const stageRef = useRef(null);
  const [zoomed, setZoomed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (activeIndex !== null && activeIndex >= 0) {
      setZoomed(false);
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [activeIndex]);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, onPrev, onNext]);

  const current = activeIndex !== null && images ? images[activeIndex] : null;

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && stageRef.current) {
        await stageRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // graceful fallback if iframe sandbox restricts native fullscreen
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-label={current ? `Photo preview: ${current.title}` : 'Photo gallery preview'}
      onClose={() => {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="m-auto max-w-5xl w-[94vw] bg-neutral-950/95 text-white border border-amber-300/35 rounded-2xl p-0 backdrop:bg-black/90 backdrop:backdrop-blur-md shadow-[0_0_80px_rgba(212,175,55,0.25)] overflow-hidden"
    >
      {current && (
        <div ref={stageRef} className="relative flex flex-col bg-neutral-950 h-full">
          <div className="flex items-center justify-between px-5 py-3.5 border-b border-amber-300/15 bg-black/50">
            <div>
              <p className={`text-[11px] uppercase tracking-[0.22em] ${accentClass}`}>
                {current.category || 'Wedding Photograph'} · SPD Photography
              </p>
              <h3 className="text-base font-medium text-white mt-0.5">{current.title}</h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                aria-label={zoomed ? 'Zoom out image' : 'Zoom in image'}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-amber-200 transition"
              >
                {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-amber-200 transition"
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close photo preview"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="relative bg-black flex items-center justify-center min-h-[55vh] max-h-[75vh] overflow-auto">
            <img
              src={current.src}
              alt={current.title}
              onClick={() => setZoomed((z) => !z)}
              className={`max-h-[72vh] w-auto object-contain transition-transform duration-500 cursor-zoom-in ${
                zoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
              }`}
            />
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-black border border-amber-300/35 text-amber-200 transition"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 hover:bg-black border border-amber-300/35 text-amber-200 transition"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          <div className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-300 border-t border-amber-300/15 bg-black/60">
            <span>{current.caption || current.title}</span>
            <span className="font-mono text-amber-300/90">{WEDDING_DATA.hashtag}</span>
          </div>
        </div>
      )}
    </dialog>
  );
}

/**
 * Full-Screen Interactive Wedding Event Experience (<dialog>):
 * Opens edge-to-edge across the entire screen whenever any wedding function is clicked.
 * Features full-screen photography, Ken Burns motion, floating date/time badges, description,
 * ParamShi Palace Marriage Garden venue details, Google Maps navigation, close button, and Prev/Next event navigation.
 */
export function EventDetailsDialog({ event, onClose, onSelectEvent }) {
  const dialogRef = useRef(null);
  const fullStageRef = useRef(null);
  const eventsList = WEDDING_DATA.events;
  const [internalIdx, setInternalIdx] = useState(() => {
    if (!event) return 0;
    const found = eventsList.findIndex((item) => item.id === event.id);
    return found >= 0 ? found : 0;
  });
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [purePhotoMode, setPurePhotoMode] = useState(false);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (event) {
      const idx = Math.max(
        0,
        eventsList.findIndex((item) => item.id === event.id)
      );
      setInternalIdx(idx);
      setActivePhotoIdx(0);
      setPurePhotoMode(false);
      if (!dlg.open) dlg.showModal();
    } else if (dlg.open) {
      dlg.close();
    }
  }, [event, eventsList]);

  const currentEvent = event
    ? eventsList[internalIdx] || event
    : null;

  const eventPhotos = currentEvent?.gallery?.length
    ? currentEvent.gallery
    : currentEvent
    ? [{ src: currentEvent.image, title: currentEvent.title, caption: currentEvent.description }]
    : [];

  const currentPhoto = eventPhotos[activePhotoIdx] || eventPhotos[0];

  const stepEvent = (delta) => {
    const nextIdx = (internalIdx + delta + eventsList.length) % eventsList.length;
    setInternalIdx(nextIdx);
    setActivePhotoIdx(0);
    if (onSelectEvent) onSelectEvent(eventsList[nextIdx]);
  };

  useEffect(() => {
    if (!event) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') stepEvent(1);
      if (e.key === 'ArrowLeft') stepEvent(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleBrowserFullscreen = async () => {
    setPurePhotoMode((v) => !v);
    try {
      if (!document.fullscreenElement && fullStageRef.current) {
        await fullStageRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Pure full-screen view inside modal still works cleanly
    }
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="event-modal-title"
      onClose={() => {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="fixed inset-0 m-0 w-screen h-[100dvh] max-w-none max-h-none border-0 rounded-none p-0 bg-black text-[#FAF3E6] backdrop:bg-black/95 overflow-hidden"
    >
      {currentEvent && currentPhoto && (
        <div ref={fullStageRef} className="relative w-full h-full flex flex-col justify-between overflow-y-auto bg-black">
          {/* Full-Screen Photograph Stage (full-bleed cover by default, full aspect-ratio contain in Pure Photo mode) */}
          <img
            key={currentPhoto.src}
            src={currentPhoto.src}
            alt={currentPhoto.title || currentEvent.title}
            style={{ objectPosition: getSmartObjectPos(currentPhoto.src) }}
            className={`fixed inset-0 w-full h-full select-none pointer-events-none transition-all duration-500 ${
              purePhotoMode ? 'object-contain bg-black' : 'object-cover animate-kenburns'
            }`}
          />

          {/* Cinematic Vignette & Contrast Gradient */}
          <div
            className={`fixed inset-0 pointer-events-none transition-opacity duration-500 ${
              purePhotoMode
                ? 'bg-gradient-to-t from-black/55 via-transparent to-black/35'
                : 'bg-gradient-to-t from-[#090507]/95 via-[#090507]/45 to-black/65'
            }`}
          />

          {/* Top Floating HUD Bar: Chapter, Pure Fullscreen Photo Toggle & Close */}
          <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-8 pt-4 sm:pt-6">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-amber-300/45 text-[11px] font-mono uppercase tracking-[0.22em] text-amber-300">
                Scene 0{internalIdx + 1} / 0{eventsList.length}
              </span>
              <span className="hidden sm:inline-flex px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[11px] font-sans uppercase tracking-[0.2em] text-neutral-200">
                {currentEvent.date} · {currentEvent.time}
              </span>
              {eventPhotos.length > 1 && (
                <button
                  type="button"
                  onClick={() => setActivePhotoIdx((p) => (p + 1) % eventPhotos.length)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-300/90 hover:bg-amber-300 text-neutral-950 font-sans font-bold text-[11px] uppercase tracking-wider shadow-lg transition"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Photo {activePhotoIdx + 1}/{eventPhotos.length}: {eventPhotos[(activePhotoIdx + 1) % eventPhotos.length]?.title || 'Switch'}
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleBrowserFullscreen}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-black/70 hover:bg-amber-300 hover:text-neutral-950 border border-amber-300/45 text-amber-200 text-xs font-sans font-medium backdrop-blur-md transition"
              >
                {purePhotoMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                <span>{purePhotoMode ? 'Show Details' : 'Full Screen'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close full-screen event details"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-black/75 hover:bg-white hover:text-black border border-white/30 text-white text-xs font-sans font-semibold backdrop-blur-md transition"
              >
                <X className="w-4 h-4" />
                <span className="hidden sm:inline">Close</span>
              </button>
            </div>
          </div>

          {/* Floating Side Prev / Next Event Arrows on Desktop */}
          <button
            type="button"
            onClick={() => stepEvent(-1)}
            aria-label="Previous wedding event"
            className="hidden md:flex fixed left-5 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-12 h-12 rounded-full bg-black/60 hover:bg-amber-300 text-amber-200 hover:text-neutral-950 border border-amber-300/45 backdrop-blur-md transition shadow-xl"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={() => stepEvent(1)}
            aria-label="Next wedding event"
            className="hidden md:flex fixed right-5 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-12 h-12 rounded-full bg-black/60 hover:bg-amber-300 text-amber-200 hover:text-neutral-950 border border-amber-300/45 backdrop-blur-md transition shadow-xl"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Bottom Full-Screen Event Content Overlay */}
          <div className="relative z-20 px-4 sm:px-10 md:px-16 pb-5 sm:pb-8 pt-10 mt-auto">
            {!purePhotoMode ? (
              <div className="max-w-6xl mx-auto space-y-5">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-sans">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-300 text-neutral-950 font-bold uppercase tracking-wider shadow">
                    <Calendar className="w-3.5 h-3.5" /> {currentEvent.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-black/75 border border-amber-300/50 text-amber-200 font-mono font-bold backdrop-blur-md">
                    <Clock className="w-3.5 h-3.5" /> {currentEvent.time}
                  </span>
                </div>

                <div className="grid lg:grid-cols-12 gap-5 items-end">
                  <div className="lg:col-span-7 space-y-2">
                    <h2
                      id="event-modal-title"
                      className="text-4xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FFF0BE] via-[#E5BE67] to-[#D4A03E] leading-[1.05]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {currentEvent.title}
                    </h2>
                    <p className="text-sm sm:text-base font-sans text-neutral-200 leading-relaxed max-w-2xl">
                      {currentEvent.description}
                    </p>
                  </div>

                  <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end justify-between">
                    <div className="w-full sm:w-auto lg:w-full rounded-2xl bg-black/65 backdrop-blur-md border border-amber-300/30 px-4 py-3 text-xs font-sans">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-amber-300 font-semibold">
                        Venue
                      </p>
                      <a
                        href={currentEvent.mapsUrl || currentEvent.mapLink || WEDDING_DATA.venue.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white font-medium mt-0.5 inline-flex items-center gap-1.5 hover:underline underline-offset-4 transition"
                      >
                        <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                        <span>{currentEvent.location || WEDDING_DATA.venue.name}</span>
                      </a>
                    </div>
                    <div className="flex flex-wrap gap-2.5 lg:justify-end">
                      <a
                        href={buildWhatsAppUrl(`Namaste! RSVP for ${currentEvent.title} (${currentEvent.date} · ${currentEvent.time}) — ${WEDDING_DATA.hashtag}`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-amber-300/45 text-amber-200 font-sans font-semibold text-xs uppercase tracking-wider transition"
                      >
                        {WEDDING_DATA.whatsapp.buttonLabel}
                      </a>
                      <a
                        href={currentEvent.mapsUrl || currentEvent.mapLink || WEDDING_DATA.venue.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-amber-300 to-amber-500 text-neutral-950 font-sans font-bold text-xs uppercase tracking-wider hover:brightness-105 transition shadow-xl shrink-0"
                      >
                        <MapPin className="w-4 h-4" /> Google Maps Navigation
                      </a>
                    </div>
                  </div>
                </div>

                {/* Bottom Previous & Next Event Controls */}
                <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => stepEvent(-1)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-amber-300 hover:text-neutral-950 border border-white/20 text-xs font-sans font-semibold text-white transition"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous: {eventsList[(internalIdx - 1 + eventsList.length) % eventsList.length].title}
                  </button>
                  <span className="hidden sm:inline text-[11px] font-mono text-amber-300/85">
                    {WEDDING_DATA.hashtag}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepEvent(1)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-amber-300 hover:text-neutral-950 border border-white/20 text-xs font-sans font-semibold text-white transition"
                  >
                    Next: {eventsList[(internalIdx + 1) % eventsList.length].title}
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2
                    id="event-modal-title"
                    className="text-2xl sm:text-4xl text-amber-200"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {currentEvent.title}
                  </h2>
                  <p className="text-xs font-sans text-neutral-200">
                    {currentEvent.date} · {currentEvent.time} ·{' '}
                    <a
                      href={currentEvent.mapsUrl || currentEvent.mapLink || WEDDING_DATA.venue.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline underline-offset-4 transition"
                    >
                      <MapPin className="w-3 h-3 text-amber-300 shrink-0" />
                      {currentEvent.location}
                    </a>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepEvent(-1)}
                    aria-label="Previous event"
                    className="p-2.5 rounded-full bg-black/70 border border-amber-300/40 text-amber-200"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepEvent(1)}
                    aria-label="Next event"
                    className="p-2.5 rounded-full bg-black/70 border border-amber-300/40 text-amber-200"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

/**
 * Unobtrusive Studio Control Pill shown on standalone template view.
 */
export function FloatingTemplateControls({
  isEmbedded = false,
  onBack,
  isPlaying,
  onToggleAudio,
  audioLabel,
  motionPaused,
  onToggleMotion,
  dark = true,
  accentBg = 'bg-amber-500 text-neutral-950',
}) {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2">
      {!isEmbedded && onBack && (
        <button
          type="button"
          onClick={onBack}
          className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium shadow-lg backdrop-blur-md border transition ${
            dark
              ? 'bg-neutral-950/85 border-white/15 text-white hover:bg-neutral-900'
              : 'bg-white/90 border-neutral-300 text-neutral-900 hover:bg-white'
          }`}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">SPD Studio</span>
        </button>
      )}
      <button
        type="button"
        onClick={onToggleMotion}
        aria-label={motionPaused ? 'Resume ambient animations' : 'Pause ambient animations'}
        title={motionPaused ? 'Resume ambient motion' : 'Pause ambient motion'}
        className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-medium shadow-lg backdrop-blur-md border transition ${
          dark
            ? 'bg-neutral-950/85 border-white/15 text-white hover:bg-neutral-900'
            : 'bg-white/90 border-neutral-300 text-neutral-900 hover:bg-white'
        }`}
      >
        {motionPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        <span className="sr-only sm:not-sr-only">{motionPaused ? 'Motion Off' : 'Motion'}</span>
      </button>
      <button
        type="button"
        onClick={onToggleAudio}
        aria-label={isPlaying ? 'Mute wedding background music' : 'Play wedding background music'}
        title={audioLabel || 'Background Music'}
        className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold shadow-xl transition transform hover:scale-105 ${accentBg}`}
      >
        {isPlaying ? <Volume2 className="w-3.5 h-3.5 animate-pulse" /> : <VolumeX className="w-3.5 h-3.5" />}
        <span>{isPlaying ? 'Music On' : 'Play Music'}</span>
      </button>
    </div>
  );
}
