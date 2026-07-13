/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Mail, MailOpen, Lock, Sparkles, X } from 'lucide-react';

export default function LetterSlide() {
  const [isOpen, setIsOpen] = useState(false);

  const letterText = `My love, ❤️

Sometimes I wonder what I did to deserve someone as special as you. You came into my life so quietly, yet you became the loudest happiness in my heart.

There are days when life feels overwhelming, but just knowing you're there gives me strength. You are my safe place, my comfort, and the person who makes even my hardest days feel a little lighter.

I know we won't always have perfect days. We may have misunderstandings, distance, or moments when life tests us. But through it all, I hope you never doubt how deeply I care about you. I don't want a perfect love—I just want a love that keeps choosing each other, no matter what.

Thank you for loving me, for believing in me when I struggle to believe in myself, and for making me feel valued. Your presence has changed my life in ways I can't fully explain.

If one day you ever feel tired, lost, or like the whole world is against you, remember this: you'll never have to face it alone. I'll be here, standing beside you, holding your hand through every storm.

I don't know what the future holds, but I know one thing for certain—I want you in it. You are not just someone I love; you are someone I want to keep choosing, every single day.

I love you more than words can ever express. Please take care of yourself, because your smile means the world to me.`;

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative overflow-hidden z-10">
      <div className="w-full max-w-2xl mx-auto text-center relative z-10">
        <div className="mb-6 text-white">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-pink-500/25 border border-pink-500/30 text-pink-300 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
            <Mail size={12} />
            A Sealed Message
          </span>
          <h2 className="font-playfair italic font-bold text-5xl md:text-6xl artistic-text-gradient">
            A Handwritten Letter for You
          </h2>
          <p className="text-xs md:text-sm text-pink-100/70 mt-1 max-w-sm mx-auto">
            Click the wax seal on the envelope to open this letter and read my heart.
          </p>
        </div>

        {/* Envelope & Letter Container */}
        <div className="relative min-h-[380px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              /* Sealed Envelope View */
              <motion.div
                key="envelope"
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -20 }}
                whileHover={{ scale: 1.03 }}
                onClick={() => setIsOpen(true)}
                className="w-full max-w-md bg-gradient-to-br from-[#4a0e2e] to-[#2d0b2e] border border-pink-500/30 rounded-3xl p-8 shadow-[0_15px_35px_-5px_rgba(255,77,109,0.4)] flex flex-col items-center justify-center cursor-pointer select-none relative group overflow-hidden h-[240px]"
              >
                {/* Envelope lining visual lines */}
                <div className="absolute inset-0 opacity-15 pointer-events-none">
                  <div className="absolute top-0 left-0 w-full h-full border-t-[120px] border-t-[#ff4d6d] border-x-[200px] border-x-transparent border-b-[120px] border-b-transparent" />
                </div>

                <div className="absolute top-4 right-4 text-pink-400/40 group-hover:scale-110 transition-transform">
                  <Sparkles size={20} />
                </div>

                {/* Wax Seal Button */}
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2.5 }}
                  className="w-16 h-16 bg-[#ff4d6d] rounded-full flex items-center justify-center shadow-lg border border-pink-400/30 hover:bg-[#ff4d6d]/90 transition-colors z-20 shadow-[#ff4d6d]/40"
                >
                  <Heart className="text-white fill-white animate-pulse" size={26} />
                </motion.div>

                <p className="mt-4 text-sm font-semibold text-pink-200 tracking-wider font-sans">
                  CLICK TO BREAK SEAL
                </p>
                <p className="text-[10px] text-pink-300/60 font-sans tracking-widest uppercase mt-1">
                  For Shrijuuu's Eyes Only
                </p>
              </motion.div>
            ) : (
              /* Unfolded Letter Sheet View */
              <motion.div
                key="letter"
                initial={{ opacity: 0, scale: 0.9, y: 40 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: 'spring', damping: 20, stiffness: 100 }}
                className="w-full bg-amber-50 text-amber-950 rounded-3xl p-8 md:p-10 shadow-[0_15px_40px_-5px_rgba(0,0,0,0.5)] border-t-[8px] border-pink-500 relative text-left"
              >
                {/* Notebook vintage grid background style */}
                <div className="absolute inset-0 bg-[radial-gradient(#e2d5c3_1px,transparent_1px)] [background-size:16px_16px] opacity-35 pointer-events-none rounded-3xl" />

                {/* Close Button / Fold Back */}
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-4 right-4 text-amber-800 hover:text-pink-600 transition-colors p-1.5 hover:bg-amber-100 rounded-full cursor-pointer z-20 border border-amber-900/15"
                  title="Seal Back"
                >
                  <X size={16} />
                </button>

                {/* Left Margin Line */}
                <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-red-400/30 pointer-events-none" />

                {/* Diary Content */}
                <div className="pl-4 font-caveat text-xl md:text-2xl leading-relaxed whitespace-pre-wrap select-text selection:bg-pink-200">
                  {letterText}
                </div>

                {/* Micro interactivity at bottom */}
                <div className="mt-8 pt-4 border-t border-amber-900/10 flex items-center justify-between text-xs text-amber-900/60 font-sans">
                  <span>Forever & Always Yours</span>
                  <div className="flex items-center gap-1 text-rose-600">
                    <Heart size={12} className="fill-rose-600 animate-pulse" />
                    <span>Your Girl</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
