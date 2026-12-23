import { useState, useEffect, useRef, useCallback } from 'react';
import { WEDDING_DATA } from '../data/weddingData';

/**
 * Procedural Web Audio API Indian Wedding & Ambient Music Synthesizer
 * + Optional custom audio file playback controlled centrally via weddingData.js.
 */
const PRESET_CONFIG = {
  royal: {
    baseFreq: 146.83, // D3 (Sa)
    scale: [1, 9 / 8, 5 / 4, 45 / 32, 3 / 2, 27 / 16, 15 / 8, 2], // Raag Yaman
    wave: 'triangle',
    intervalMs: 1350,
    label: 'Raag Yaman · Shehnai & Tanpura',
  },
  divine: {
    baseFreq: 164.81, // E3
    scale: [1, 9 / 8, 5 / 4, 3 / 2, 27 / 16, 2], // Raag Bhupali (Bansuri pentatonic)
    wave: 'sine',
    intervalMs: 1500,
    label: 'Raag Bhupali · Sacred Bansuri',
  },
  cinematic: {
    baseFreq: 130.81, // C3
    scale: [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 15 / 8, 2], // Warm orchestral major 9th
    wave: 'sine',
    intervalMs: 1800,
    label: 'Royal Strings & Harp',
  },
  celebration: {
    baseFreq: 174.61, // F3
    scale: [1, 9 / 8, 5 / 4, 4 / 3, 3 / 2, 5 / 3, 2], // Bright festive Bilawal
    wave: 'triangle',
    intervalMs: 1100,
    label: 'Festive Santoor & Folk Drone',
  },
};

export function useWeddingAudio(presetOverride) {
  const musicCfg = WEDDING_DATA.music || {};
  const presetKey = presetOverride || musicCfg.preset || 'royal';
  const customAudioUrl = musicCfg.customAudioUrl || '';
  const enabled = musicCfg.enabled !== false;

  const [isPlaying, setIsPlaying] = useState(false);
  const ctxRef = useRef(null);
  const masterGainRef = useRef(null);
  const droneNodesRef = useRef([]);
  const timerRef = useRef(null);
  const stepRef = useRef(0);
  const htmlAudioRef = useRef(null);

  const config = PRESET_CONFIG[presetKey] || PRESET_CONFIG.royal;

  const stopEngine = useCallback(() => {
    if (htmlAudioRef.current) {
      htmlAudioRef.current.pause();
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (masterGainRef.current && ctxRef.current) {
      const now = ctxRef.current.currentTime;
      try {
        masterGainRef.current.gain.cancelScheduledValues(now);
        masterGainRef.current.gain.setTargetAtTime(0.0001, now, 0.25);
      } catch {
        // ignore
      }
    }
    const nodes = droneNodesRef.current;
    droneNodesRef.current = [];
    setTimeout(() => {
      nodes.forEach((n) => {
        try {
          n.stop();
          n.disconnect();
        } catch {
          // ignore
        }
      });
    }, 350);
    setIsPlaying(false);
  }, []);

  const triggerNote = useCallback((ctx, dest, freq, waveType, duration = 2.4) => {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = waveType;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(480, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.065, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }, []);

  const startEngine = useCallback(async () => {
    if (!enabled) return;
    try {
      if (customAudioUrl) {
        if (!htmlAudioRef.current) {
          htmlAudioRef.current = new Audio(customAudioUrl);
          htmlAudioRef.current.loop = true;
        }
        htmlAudioRef.current.volume = typeof musicCfg.volume === 'number' ? musicCfg.volume : 0.65;
        await htmlAudioRef.current.play();
        setIsPlaying(true);
        return;
      }

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      if (!ctxRef.current) {
        ctxRef.current = new AudioCtx();
      }
      const ctx = ctxRef.current;
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.linearRampToValueAtTime(musicCfg.volume || 0.65, ctx.currentTime + 1.1);
      master.connect(ctx.destination);
      masterGainRef.current = master;

      const droneRatios = [1, 1.5, 2];
      const createdDrones = [];
      droneRatios.forEach((ratio, idx) => {
        const osc = ctx.createOscillator();
        const droneFilter = ctx.createBiquadFilter();
        const droneGain = ctx.createGain();

        osc.type = idx === 1 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(config.baseFreq * ratio, ctx.currentTime);

        droneFilter.type = 'lowpass';
        droneFilter.frequency.setValueAtTime(520, ctx.currentTime);

        droneGain.gain.setValueAtTime(idx === 0 ? 0.075 : 0.035, ctx.currentTime);

        osc.connect(droneFilter);
        droneFilter.connect(droneGain);
        droneGain.connect(master);
        osc.start();
        createdDrones.push(osc);
      });
      droneNodesRef.current = createdDrones;

      const motif = [0, 2, 4, 3, 5, 4, 2, 1, 0, 4, 6, 7, 5, 4, 2, 0];
      const playStep = () => {
        if (!ctxRef.current || !masterGainRef.current) return;
        const scaleIdx = motif[stepRef.current % motif.length] % config.scale.length;
        const octaveMult = stepRef.current % 7 === 0 ? 2 : 1;
        const freq = config.baseFreq * 2 * config.scale[scaleIdx] * (octaveMult === 2 ? 1.5 : 1);
        triggerNote(ctx, master, freq, config.wave, 2.2);
        stepRef.current += 1;
      };

      playStep();
      timerRef.current = setInterval(playStep, config.intervalMs);
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  }, [config, customAudioUrl, enabled, musicCfg.volume, triggerNote]);

  const toggle = useCallback(() => {
    if (isPlaying) {
      stopEngine();
    } else {
      startEngine();
    }
  }, [isPlaying, startEngine, stopEngine]);

  useEffect(() => {
    return () => {
      if (htmlAudioRef.current) {
        htmlAudioRef.current.pause();
        htmlAudioRef.current = null;
      }
      if (timerRef.current) clearInterval(timerRef.current);
      droneNodesRef.current.forEach((n) => {
        try {
          n.stop();
        } catch {
          // ignore
        }
      });
      if (ctxRef.current && ctxRef.current.state !== 'closed') {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return {
    isPlaying,
    toggle,
    stop: stopEngine,
    presetLabel: musicCfg.title || config.label,
  };
}
