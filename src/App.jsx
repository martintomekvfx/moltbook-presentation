import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

import Introduction from './slides/Introduction';
import OpenClaw from './slides/OpenClaw';
import Moltbook from './slides/Moltbook';
import Examples from './slides/Examples';
import MediaTheory from './slides/MediaTheory';
import CriticalQuestions from './slides/CriticalQuestions';
import Conclusion from './slides/Conclusion';

const slides = [
  Introduction,
  OpenClaw,
  Moltbook,
  Examples,
  MediaTheory,
  CriticalQuestions,
  Conclusion,
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (currentSlide < slides.length - 1) {
          setDirection(1);
          setCurrentSlide(prev => prev + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (currentSlide > 0) {
          setDirection(-1);
          setCurrentSlide(prev => prev - 1);
        }
      } else if (e.key === 'Home') {
        setDirection(-1);
        setCurrentSlide(0);
      } else if (e.key === 'End') {
        setDirection(1);
        setCurrentSlide(slides.length - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const CurrentSlide = slides[currentSlide];
  const progress = ((currentSlide + 1) / slides.length) * 100;

  const variants = {
    enter: (direction) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
    }),
  };

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative' }}>
      <div className="progress" style={{ width: `${progress}%` }} />

      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
          style={{ position: 'absolute', inset: 0 }}
        >
          <CurrentSlide />
        </motion.div>
      </AnimatePresence>

      <div className="slide-counter">
        {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </div>

      <div className="nav-hint">
        ← → navigate
      </div>
    </div>
  );
}
