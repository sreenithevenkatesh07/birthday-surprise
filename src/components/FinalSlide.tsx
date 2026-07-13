/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Heart, RefreshCw, Star, Sparkles } from 'lucide-react';

interface FinalSlideProps {
  onReplay: () => void;
}

export default function FinalSlide({ onReplay }: FinalSlideProps) {
  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden z-10">
      {/* Tiny subtle glowing background stars */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            animate={{ opacity: [0.2, 0.8, 0.2] }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 2,
            }}
            className="absolute text-pink-300/30"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
          >
            <Star size={Math.random() * 8 + 4} className="fill-pink-300/10" />
          </motion.div>
        ))}
      </div>

      <div className="w-full max-w-xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="artistic-glass-panel rounded-[48px] p-8 md:p-10 text-white relative"
        >
          {/* Top Heart Animation */}
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
            className="inline-flex items-center justify-center w-16 h-16 bg-[#ff4d6d]/20 border border-pink-500/30 rounded-full mb-6 text-[#ff4d6d]"
          >
            <Heart size={32} className="fill-[#ff4d6d]" />
          </motion.div>

          {/* Big Glowing Header */}
          <h2 className="font-playfair italic font-bold text-5xl md:text-6xl artistic-text-gradient mb-6 drop-shadow-[0_4px_12px_rgba(255,77,109,0.4)] tracking-wide leading-normal">
            I Love You Shrijuuu
          </h2>

          <div className="flex items-center justify-center gap-2.5 mb-8">
            <div className="h-[1px] w-8 bg-pink-500/40" />
            <Sparkles className="text-amber-300 animate-pulse" size={16} />
            <span className="text-xs text-pink-200 font-mono tracking-widest uppercase">
              To Infinity and Beyond
            </span>
            <Sparkles className="text-amber-300 animate-pulse delay-150" size={16} />
            <div className="h-[1px] w-8 bg-pink-500/40" />
          </div>

          {/* Core Love Closing Paragraph */}
          <div className="space-y-4 text-sm md:text-base text-pink-100/90 font-sans leading-relaxed tracking-wide max-w-md mx-auto mb-10">
            <p>
              I don't know what the future holds, but I know one thing for certain—I want you in it. 
              You are not just someone I love; you are someone I want to keep choosing, every single day.
            </p>
            <p>
              Thank you for being my anchor, my sweetest smiles, and the beat of my heart. 
              I am so incredibly lucky to have you.
            </p>
          </div>

          {/* Replay action */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onReplay}
            className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/15 text-pink-100 font-semibold py-3 px-6 rounded-full text-xs tracking-wider transition-all cursor-pointer shadow-md"
          >
            <RefreshCw size={14} className="animate-spin-slow" />
            Replay Our Story
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}
