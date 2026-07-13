/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart } from 'lucide-react';

interface Balloon {
  id: number;
  x: number; // left percentage
  delay: number;
  color: string;
  size: number;
}

export default function BirthdaySlide() {
  const [balloons, setBalloons] = useState<Balloon[]>([]);
  const [typedText, setTypedText] = useState('');
  const fullText = "Happy Birthday shriijuuu💗!";

  // Trigger typewriter effect
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, index + 1));
      index++;
      if (index >= fullText.length) {
        clearInterval(interval);
      }
    }, 100);

    // Populate balloons
    const colors = [
      'from-pink-500 to-rose-400',
      'from-red-500 to-pink-600',
      'from-amber-400 to-amber-200',
      'from-purple-500 to-pink-500',
      'from-rose-600 to-red-600',
    ];
    const generatedBalloons = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      x: Math.random() * 90 + 5, // random X percent
      delay: Math.random() * 5,  // random staggered delays
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 30 + 35, // 35px to 65px width
    }));
    setBalloons(generatedBalloons);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden z-10">
      {/* Balloons floating background */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {balloons.map((b) => (
          <motion.div
            key={b.id}
            initial={{ y: '110vh', x: `${b.x}vw`, rotate: 0, opacity: 0 }}
            animate={{
              y: '-20vh',
              x: [`${b.x}vw`, `${b.x + (Math.random() * 10 - 5)}vw`, `${b.x}vw`],
              rotate: [-5, 10, -5],
              opacity: [0, 0.9, 0.9, 0],
            }}
            transition={{
              duration: 12,
              delay: b.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute flex flex-col items-center"
            style={{ width: b.size }}
          >
            {/* Balloon Body */}
            <div
              className={`rounded-full bg-gradient-to-tr ${b.color} aspect-[3/4] w-full shadow-lg relative`}
              style={{
                borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
              }}
            >
              {/* Highlight shine */}
              <div className="absolute top-2 left-2.5 w-3 h-6 bg-white/25 rounded-full rotate-12" />
            </div>
            {/* Balloon knot */}
            <div className="w-2.5 h-1.5 bg-rose-500/60 rounded-sm -mt-0.5" />
            {/* Balloon string */}
            <div className="w-0.5 h-16 bg-white/20 border-dashed border-l border-white/15" />
          </motion.div>
        ))}
      </div>

      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-xl artistic-glass-panel rounded-[48px] p-8 md:p-10 text-center text-white relative z-10"
      >
        <div className="absolute top-4 right-4 text-pink-300 animate-spin-slow">
          <Sparkles size={24} />
        </div>

        {/* Floating Hearts Decoration */}
        <div className="absolute -top-6 -left-6 text-pink-400 opacity-60 animate-bounce">
          <Heart size={44} className="fill-pink-400" />
        </div>
        <div className="absolute -bottom-6 -right-6 text-rose-500 opacity-60 animate-bounce delay-500">
          <Heart size={44} className="fill-rose-500" />
        </div>

        {/* Typewritten Big Romantic Title */}
        <h2 className="font-playfair italic font-bold text-5xl md:text-6xl artistic-text-gradient mb-6 drop-shadow-md leading-normal select-none min-h-[70px]">
          {typedText}
          <span className="animate-pulse ml-0.5 font-sans text-pink-300">|</span>
        </h2>

        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-pink-400" />
          <Heart size={16} className="text-pink-400 fill-pink-400 animate-pulse" />
          <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-pink-400" />
        </div>

        {/* Romantic Letter segment */}
        <div className="space-y-4 text-base md:text-lg leading-relaxed text-pink-100 font-sans tracking-wide">
          <p>
            To the boy who stole my heart and fills every single corner of my soul with endless smiles. 
            Today is a celebration of <span className="text-amber-300 font-semibold underline decoration-pink-400 decoration-wavy underline-offset-4">YOU</span>—your beautiful laugh, your kind eyes, and the beautiful person you are.
          </p>
          <p>
            Thank you for being my constant happy place, my warmest hug, and my best friend. 
            May this year bring you all the love, magic, and success that you so deeply deserve.
          </p>
        </div>

        {/* Sparkly interactive quote banner */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="mt-8 bg-gradient-to-r from-pink-500/25 to-rose-500/25 border border-pink-500/30 py-3.5 px-5 rounded-2xl flex items-center justify-center gap-2"
        >
          <Sparkles size={18} className="text-amber-300 fill-amber-300 animate-pulse" />
          <p className="text-xs md:text-sm text-pink-200 font-sans italic">
            "I love you and I love celebrating the day you were born."
          </p>
          <Sparkles size={18} className="text-amber-300 fill-amber-300 animate-pulse delay-200" />
        </motion.div>
      </motion.div>
    </div>
  );
}
