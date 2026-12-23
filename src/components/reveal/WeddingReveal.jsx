import { AnimatePresence, motion } from 'framer-motion';
import { WEDDING_DATA } from '../../data/weddingData';

export default function WeddingReveal({ doorsOpen, heartOpened, onHeartClick, onEnter }) {
  return (
    <AnimatePresence>
      {!doorsOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#14060A]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.2),transparent_65%)]" />
          <div className="relative z-20 flex flex-col items-center justify-center text-center px-5">
            <AnimatePresence>
              {heartOpened && (
                <motion.div initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="mb-8">
                  <p className="text-amber-300 text-xs tracking-[0.4em] mb-3">शुभ विवाह</p>
                  <h1 className="text-3xl sm:text-5xl text-amber-100 tracking-widest" style={{ fontFamily: 'var(--font-display)' }}>
                    GOUR FAMILY
                  </h1>
                  <div className="w-32 h-px bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-5" />
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              animate={heartOpened ? { scale: [1, 1.25, 0.85], opacity: [1, 1, 0.15] } : { scale: [1, 1.06, 1] }}
              transition={heartOpened ? { duration: 1.3 } : { duration: 2, repeat: Infinity }}
              onClick={onHeartClick}
              className="cursor-pointer relative"
            >
              <div className="relative w-[130px] sm:w-[180px] drop-shadow-[0_0_35px_rgba(255,70,100,0.65)]">
                <svg viewBox="0 0 200 180" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="heartGold" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#ffcf4a" />
                      <stop offset="50%" stopColor="#ff4d6d" />
                      <stop offset="100%" stopColor="#c9184a" />
                    </linearGradient>
                  </defs>
                  <path d="M100 170 C85 145 12 95 12 52 C12 5 70 -5 100 35 C130 -5 188 5 188 52 C188 95 115 145 100 170 Z" fill="url(#heartGold)" />
                </svg>
              </div>
            </motion.div>

            <AnimatePresence>
              {!heartOpened && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.9, delay: 0.25, ease: 'easeOut' }} className="mt-7 sm:mt-8 text-center drop-shadow-[0_0_14px_rgba(212,175,55,0.28)]">
                  <p className="text-lg sm:text-xl font-medium tracking-[0.16em] text-amber-300" style={{ fontFamily: 'var(--font-display)' }}>SPD PHOTOGRAPHY</p>
                  <p className="mt-1 text-[9px] sm:text-[10px] uppercase tracking-[0.32em] text-amber-100/75">SHADOW PIXEL DREAMS</p>
                  <p className="mt-1 text-[10px] sm:text-xs tracking-[0.06em] text-[#F8EED8]/85">Capturing Love • Creating Memories</p>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {heartOpened && (
                <motion.div initial={{ opacity: 0, scale: 0.6, y: 35 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.5 }} className="mt-5">
                  <p className="text-amber-300 text-xs tracking-[0.35em] mb-4 uppercase">Together Forever</p>
                  <h2 className="text-3xl sm:text-5xl text-white leading-relaxed" style={{ fontFamily: 'var(--font-display)' }}>{WEDDING_DATA.couple.names}</h2>
                  <p className="text-amber-200 mt-4 text-sm tracking-widest">♥ A Beautiful Beginning ♥</p>
                  <motion.button type="button" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} onClick={onEnter} className="mt-9 px-9 py-4 rounded-full bg-gradient-to-r from-amber-300 to-amber-500 text-[#19080C] font-bold text-xs tracking-[0.2em] shadow-[0_0_35px_rgba(245,196,81,0.5)]">
                    ♥ OPEN WEDDING INVITATION ♥
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>

            {!heartOpened && (
              <motion.p animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }} className="mt-5 text-amber-200 text-xs tracking-[0.3em]">
                TOUCH THE HEART TO OPEN
              </motion.p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
