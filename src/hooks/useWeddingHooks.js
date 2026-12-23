import { useState, useEffect, useCallback, useRef } from 'react';
import { WEDDING_DATA, WEDDING_TARGET_ISO } from '../data/weddingData';

export function useCountdown(targetIso = WEDDING_DATA.targetDateIso || WEDDING_TARGET_ISO) {
  const getTimeLeft = useCallback(() => {
    const diff = new Date(targetIso).getTime() - Date.now();
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isCompleted: true };
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { days, hours, minutes, seconds, isCompleted: false };
  }, [targetIso]);

  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, [getTimeLeft]);

  return timeLeft;
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

export function useRSVPForm(templateId = 'default') {
  const storageKey = `spd_rsvp_${templateId}`;
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState(() => {
    try {
      const saved = sessionStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return {
      name: '',
      phone: '',
      guests: '',
      attending: 'yes',
      events: WEDDING_DATA.events.slice(1).map((ev) => ev.title),
      message: '',
    };
  });

  const updateField = useCallback((field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }, []);

  const toggleEvent = useCallback((eventTitle) => {
    setFormData((prev) => {
      const exists = prev.events.includes(eventTitle);
      return {
        ...prev,
        events: exists
          ? prev.events.filter((e) => e !== eventTitle)
          : [...prev.events, eventTitle],
      };
    });
  }, []);

  const submitRSVP = useCallback(
    (e) => {
      if (e) e.preventDefault();
      if (!formData.name.trim()) return false;
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(formData));
      } catch {
        // ignore
      }
      setSubmitted(true);
      return true;
    },
    [formData, storageKey]
  );

  const resetRSVP = useCallback(() => {
    setSubmitted(false);
  }, []);

  return {
    formData,
    submitted,
    updateField,
    toggleEvent,
    submitRSVP,
    resetRSVP,
  };
}

export function useMotionPause() {
  const [paused, setPaused] = useState(false);
  const togglePause = useCallback(() => setPaused((p) => !p), []);
  return { paused, setPaused, togglePause };
}

export function useScrollProgress(ref) {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const update = () => {
      const el = ref?.current;
      if (!el) {
        const docH =
          document.documentElement.scrollHeight - window.innerHeight;
        setProgress(docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0);
        return;
      }
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      const p = Math.min(1, Math.max(0, -rect.top / total));
      setProgress(p);
    };

    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [ref]);

  return progress;
}
