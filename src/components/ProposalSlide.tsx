/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Trophy } from 'lucide-react';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotationSpeed: number;
}

export default function ProposalSlide() {
  const [hasAccepted, setHasAccepted] = useState(false);
  const [noButtonOffset, setNoButtonOffset] = useState({ x: 0, y: 0 });
  const [noCount, setNoCount] = useState(0);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const NO_BUTTON_TEXTS = [
    'No 😢',
    'Are you sure? 💔',
    'Think again! 🥺',
    'Nice try! 😂',
    'Error 404: Option unavailable! 😜',
    'Try clicking YES! 😉',
    'Never! 🤭',
    'But I love you! 🥰',
  ];

  const handleNoHover = () => {
    // Playfully dodge cursor! Generate random X and Y offset
    const boxWidth = 300;
    const boxHeight = 150;
    
    // Choose coordinates that keep the button inside the visible viewport area
    const randomX = (Math.random() - 0.5) * boxWidth;
    const randomY = (Math.random() - 0.5) * boxHeight;

    setNoButtonOffset({ x: randomX, y: randomY });
    setNoCount((prev) => (prev + 1) % NO_BUTTON_TEXTS.length);
  };

  const triggerCelebrationConfetti = () => {
    const colors = ['#ff4b72', '#ff8da1', '#ffd700', '#da70d6', '#ff1493', '#ffeb3b'];
    const newConfetti: ConfettiPiece[] = Array.from({ length: 100 }).map((_, i) => ({
      id: i,
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 8 + 6,
      speedX: (Math.random() - 0.5) * 12,
      speedY: (Math.random() - 0.5) * 12 - 5, // shoot slightly upward
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
    }));
    setConfetti(newConfetti);

    // Animate confetti dropping over time
    const startTime = Date.now();
    const updateConfetti = () => {
      setConfetti((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.speedX,
            y: p.y + p.speedY,
            speedY: p.speedY + 0.15, // gravity
            rotation: p.rotation + p.rotationSpeed,
          }))
          .filter((p) => p.y < window.innerHeight + 20 && p.x > -20 && p.x < window.innerWidth + 20)
      );

      if (Date.now() - startTime < 5000) {
        requestAnimationFrame(updateConfetti);
      }
    };
    requestAnimationFrame(updateConfetti);
  };

  const handleYesClick = () => {
    setHasAccepted(true);
    triggerCelebrationConfetti();
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden z-10"
    >
      {/* Celebration Confetti Render */}
      <div className="absolute inset-0 pointer-events-none z-50">
        {confetti.map((c) => (
          <div
            key={c.id}
            className="absolute rounded-full"
            style={{
              left: c.x,
              top: c.y,
              width: c.size,
              height: c.size,
              backgroundColor: c.color,
              transform: `rotate(${c.rotation}deg)`,
            }}
          />
        ))}
      </div>

      <div className="w-full max-w-xl mx-auto text-center relative z-10">
        <AnimatePresence mode="wait">
          {!hasAccepted ? (
            /* Proposal Card */
            <motion.div
              key="proposal"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -40 }}
              className="artistic-glass-panel rounded-[48px] p-8 md:p-10 text-white relative"
            >
              {/* Glowing Background Heart Backing */}
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
                <Heart size={300} className="fill-white" />
              </div>

              {/* Header Badge */}
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-pink-500/20 border border-pink-500/30 text-pink-300 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
                <Heart size={12} className="fill-pink-300" />
                The Ultimate Question
              </span>

              {/* The Proposal Question */}
              <h2 className="font-playfair italic font-bold text-5xl md:text-6xl artistic-text-gradient mb-8 drop-shadow-md leading-normal select-none">
                Will you be mine forever? 💍
              </h2>

              <p className="text-sm text-pink-100/75 max-w-sm mx-auto mb-10 leading-relaxed font-sans">
                Through every laugh, every storm, every quiet afternoon, and every wild adventure... I want you.
              </p>

              {/* Action Buttons */}
              <div className="relative flex flex-col sm:flex-row items-center justify-center gap-6 min-h-[120px]">
                {/* YES BUTTON */}
                <motion.button
                  whileHover={{ scale: 1.1, boxShadow: '0 0 25px rgba(255,77,109,0.6)' }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleYesClick}
                  className="relative group overflow-hidden artistic-btn-primary text-white font-bold py-4 px-10 rounded-2xl text-lg shadow-lg cursor-pointer border border-pink-400/20 z-10 w-full sm:w-auto"
                >
                  YES, FOREVER! 💍❤️
                </motion.button>

                {/* NO DODGING BUTTON */}
                <motion.button
                  animate={{ x: noButtonOffset.x, y: noButtonOffset.y }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  onMouseEnter={handleNoHover}
                  onTouchStart={handleNoHover}
                  onClick={handleNoHover} // fallback click
                  className="bg-zinc-800/60 hover:bg-zinc-800/80 backdrop-blur-md border border-zinc-500/20 text-zinc-300 font-semibold py-3.5 px-8 rounded-2xl text-sm transition-all shadow-md cursor-pointer absolute sm:relative w-full sm:w-auto"
                >
                  {NO_BUTTON_TEXTS[noCount]}
                </motion.button>
              </div>
            </motion.div>
          ) : (
            /* Celebration Card */
            <motion.div
              key="celebration"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 15 }}
              className="artistic-glass-panel rounded-[48px] p-8 md:p-10 text-white text-center relative"
            >
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-[#ff4d6d] rounded-full flex items-center justify-center shadow-lg border border-pink-400/30 shadow-[#ff4d6d]/40">
                <Trophy className="text-white" size={32} />
              </div>

              <div className="mt-8 mb-6">
                <h2 className="font-playfair italic font-bold text-5xl md:text-6xl artistic-text-gradient mb-2 leading-normal">
                  My Heart is Yours! 💖
                </h2>
                <div className="flex items-center justify-center gap-1 text-pink-400 my-4">
                  <Heart className="fill-pink-400 animate-bounce" size={24} />
                  <Heart className="fill-pink-400 animate-bounce delay-150" size={32} />
                  <Heart className="fill-pink-400 animate-bounce delay-300" size={24} />
                </div>
              </div>

              <p className="text-base md:text-lg text-pink-100 font-sans leading-relaxed tracking-wide max-w-md mx-auto mb-6">
                You just made me the happiest person alive! I promise to love you, cheer for you, and choose you every single day of our lives. 👩‍❤️‍👨
              </p>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-xs text-amber-300/80 font-mono tracking-widest uppercase flex items-center justify-center gap-1.5"
              >
                <Sparkles size={14} className="animate-spin-slow" />
                Two Hearts, Bound Forever
                <Sparkles size={14} className="animate-spin-slow delay-200" />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
