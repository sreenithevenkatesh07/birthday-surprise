/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, TouchEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Sparkles, Heart } from 'lucide-react';

import BackgroundParticles from './components/BackgroundParticles';
import AudioPlayer from './components/AudioPlayer';
import LockScreen from './components/LockScreen';
import BirthdaySlide from './components/BirthdaySlide';
import PromisesSlide from './components/PromisesSlide';
import LetterSlide from './components/LetterSlide';
import ProposalSlide from './components/ProposalSlide';
import FinalSlide from './components/FinalSlide';

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(1); // 1: Birthday, 2: Gallery, 3: Letter, 4: Proposal, 5: Final

  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  // Background gradient map for storytelling progression
  const GRADIENTS = [
    'radial-gradient(circle at 50% 50%, #5c1138 0%, #2d0b2e 45%, #130610 100%)', // Slide 1: Birthday
    'radial-gradient(circle at 50% 50%, #4a0e2e 0%, #260721 40%, #10040c 100%)', // Slide 2: Gallery
    'radial-gradient(circle at 50% 50%, #520b2e 0%, #2b0629 45%, #150311 100%)', // Slide 3: Letter
    'radial-gradient(circle at 50% 50%, #631238 0%, #30032c 40%, #150013 100%)', // Slide 4: Proposal
    'radial-gradient(circle at 50% 50%, #4e0a29 0%, #230424 45%, #0d010d 100%)', // Slide 5: Final
  ];

  const handleNext = () => {
    if (currentSlide < 5) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const handlePrev = () => {
    if (currentSlide > 1) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleReplay = () => {
    setCurrentSlide(1);
  };

  // Touch handlers for mobile swipe navigation
  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!isUnlocked) return;
    
    // Prevent swiping during the proposal slide to ensure they interact
    if (currentSlide === 4) return;

    const diff = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 60;

    if (Math.abs(diff) > minSwipeDistance) {
      if (diff > 0) {
        // Swipe Left -> Next
        handleNext();
      } else {
        // Swipe Right -> Prev
        handlePrev();
      }
    }
  };

  const renderActiveSlide = () => {
    switch (currentSlide) {
      case 1:
        return <BirthdaySlide />;
      case 2:
        return <PromisesSlide />;
      case 3:
        return <LetterSlide />;
      case 4:
        return <ProposalSlide />;
      case 5:
        return <FinalSlide onReplay={handleReplay} />;
      default:
        return <BirthdaySlide />;
    }
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="min-h-screen w-full relative overflow-x-hidden transition-all duration-1000 ease-in-out font-sans flex flex-col justify-between"
      style={{
        background: !isUnlocked
          ? 'radial-gradient(circle at 50% 50%, #4a0a25 0%, #20051e 45%, #0f020c 100%)'
          : GRADIENTS[currentSlide - 1]
      }}
    >
      {/* Aesthetic Background Vector Hearts from Artistic Flair design */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-40">
        <motion.svg
          animate={{ y: [0, -15, 0], scale: [1, 1.05, 1], rotate: [0, 3, 0] }}
          transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
          className="absolute top-[10%] left-[5%] text-pink-500/10 fill-pink-500/10"
          width="120"
          height="120"
          viewBox="0 0 24 24"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </motion.svg>

        <motion.svg
          animate={{ y: [0, 20, 0], scale: [1, 0.95, 1], rotate: [0, -4, 0] }}
          transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut', delay: 1 }}
          className="absolute top-[70%] right-[8%] text-pink-500/10 fill-pink-500/10"
          width="80"
          height="80"
          viewBox="0 0 24 24"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </motion.svg>

        <motion.svg
          animate={{ y: [0, -10, 0], scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 2 }}
          className="absolute top-[40%] right-[85%] text-pink-500/5 fill-pink-500/5"
          width="110"
          height="110"
          viewBox="0 0 24 24"
        >
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </motion.svg>
      </div>

      {/* Background Interactive Particles & Sparkles */}
      <BackgroundParticles />

      {/* Persistent Audio player (starts muted or procedural) */}
      <AudioPlayer />

      {/* Main Content Area */}
      <div className="flex-grow w-full flex items-center justify-center relative">
        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            <motion.div
              key="lock"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6 }}
              className="w-full"
            >
              <LockScreen onUnlock={() => setIsUnlocked(true)} />
            </motion.div>
          ) : (
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              {renderActiveSlide()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Storybook Slide Navigation Dock */}
      {isUnlocked && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-white/5 backdrop-blur-xl border border-white/10 py-3.5 px-6 rounded-full shadow-[0_8px_32px_0_rgba(255,105,180,0.1)] flex items-center gap-5 md:gap-7 select-none"
        >
          {/* Previous Arrow Button */}
          <button
            onClick={handlePrev}
            disabled={currentSlide === 1}
            className={`p-2 rounded-full transition-all border ${
              currentSlide === 1
                ? 'opacity-25 border-transparent text-pink-300/40 cursor-not-allowed'
                : 'hover:bg-pink-500/10 border-pink-500/15 text-pink-300 hover:scale-105 active:scale-95 cursor-pointer'
            }`}
            title="Previous Story"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Pagination Indicators */}
          <div className="flex items-center gap-2 md:gap-3">
            {Array.from({ length: 5 }).map((_, index) => {
              const slideNum = index + 1;
              const isActive = currentSlide === slideNum;
              return (
                <button
                  key={slideNum}
                  onClick={() => setCurrentSlide(slideNum)}
                  className={`relative flex items-center justify-center transition-all duration-300 ${
                    isActive ? 'w-8 h-2' : 'w-2 h-2 hover:bg-white/45'
                  } rounded-full cursor-pointer`}
                  title={`Go to slide ${slideNum}`}
                >
                  {isActive ? (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-0 bg-[#ff4d6d] rounded-full shadow-md shadow-[#ff4d6d]/40 border border-pink-400/25"
                    />
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-white/20" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Next Arrow Button */}
          <button
            onClick={handleNext}
            disabled={currentSlide === 5}
            className={`p-2 rounded-full transition-all border ${
              currentSlide === 5
                ? 'opacity-25 border-transparent text-pink-300/40 cursor-not-allowed'
                : 'hover:bg-pink-500/10 border-pink-500/15 text-pink-300 hover:scale-105 active:scale-95 cursor-pointer'
            }`}
            title="Next Story"
          >
            <ChevronRight size={18} />
          </button>
        </motion.div>
      )}

      {/* Delicate floating credit indicator */}
      {isUnlocked && (
        <div className="fixed top-4 left-6 z-40 hidden md:flex items-center gap-1 text-pink-300/40 font-sans text-[10px] uppercase tracking-widest select-none">
          <Sparkles size={10} />
          <span>Surprise Storybook</span>
        </div>
      )}
    </div>
  );
}
