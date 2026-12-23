import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { BubbleCursorEffect } from '../components/effects/BubbleCursorEffect';
import Template01RoyalPalace from '../templates/Template01RoyalPalace';

export default function App() {
  useEffect(() => {
    document.title = ` — ${WEDDING_DATA.couple.shortNames} | ${WEDDING_DATA.studio}`;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Template01RoyalPalace />
      <BubbleCursorEffect />
    </MotionConfig>
  );
}
