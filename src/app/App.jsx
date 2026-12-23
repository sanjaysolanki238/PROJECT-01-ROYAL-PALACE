import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { BubbleCursorEffect } from '../components/effects/BubbleCursorEffect';
import Template01RoyalPalace from '../templates/Template01RoyalPalace';

export default function App() {
  useEffect(() => {
    document.title = 'Pragya & Abhishek | Wedding Invitation';
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Template01RoyalPalace />
      <BubbleCursorEffect />
    </MotionConfig>
  );
}
