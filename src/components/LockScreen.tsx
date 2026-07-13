/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { motion, useAnimation } from 'motion/react';
import { Heart, KeyRound, Sparkles, HelpCircle } from 'lucide-react';

interface LockScreenProps {
  onUnlock: () => void;
}

export default function LockScreen({ onUnlock }: LockScreenProps) {
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [showClue, setShowClue] = useState(false);
  const controls = useAnimation();

  const checkPasscode = async (e: FormEvent) => {
    e.preventDefault();
    const normalized = passcode.trim().toLowerCase();

    // Support flexible passcodes to avoid frustration!
    const validCodes = [
      'shrijuuu',
      'shriju',
      'shriijuuu',
      'shrijuuu💗',
      'love',
      'anniversary',
      '143',
      'shri'
    ];

    if (normalized === '' || !validCodes.some(code => normalized.includes(code))) {
      // Trigger romantic shake animation
      setErrorMsg([
        'Aww, wrong key to my heart! Try again ❤️',
        'Hmm, double check your spelling, cutie! 😉',
        'Incorrect passcode, but I still love you! 🥰',
        'Hint: Try his name or nickname (e.g. shrijuuu) ✨'
      ][Math.floor(Math.random() * 4)]);

      // Shake sequence using motion
      await controls.start({
        x: [-10, 10, -10, 10, -5, 5, 0],
        transition: { duration: 0.5, ease: 'easeInOut' }
      });
    } else {
      // Success animation transition
      setErrorMsg('');
      onUnlock();
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 relative z-10 overflow-hidden">
      {/* Glossy Romantic Backplate */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md artistic-glass-panel rounded-[48px] p-8 text-center text-white relative z-10"
      >
        {/* Floating elements inside card */}
        <div className="absolute top-4 right-4 text-pink-300/40 animate-pulse">
          <Sparkles size={24} />
        </div>

        {/* Lock Screen Icon Header */}
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
          className="mx-auto w-20 h-20 bg-[#ff4d6d] rounded-full flex items-center justify-center shadow-lg mb-6 border border-pink-400/30 shadow-[#ff4d6d]/30"
        >
          <Heart className="text-white fill-white animate-[pulse_2s_infinite]" size={36} />
        </motion.div>

        {/* Surprise Title */}
        <h1 className="font-playfair italic font-bold artistic-text-gradient text-5xl mb-2 drop-shadow-md">
          A Surprise Awaits
        </h1>
        <p className="text-sm text-pink-100/80 mb-6 font-sans">
          To enter the story of us, please unlock the door to my heart.
        </p>

        {/* Passcode Entry Form */}
        <motion.form animate={controls} onSubmit={checkPasscode} className="space-y-4">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-300">
              <KeyRound size={18} />
            </span>
            <input
              type="text"
              placeholder="Enter your nickname..."
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              className="w-full bg-rose-950/45 border border-pink-500/30 rounded-2xl py-3.5 pl-12 pr-4 text-center text-white placeholder-pink-300/50 focus:outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-500/20 transition-all font-sans text-base tracking-wide"
            />
          </div>

          {/* Feedback messages */}
          {errorMsg && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs font-semibold text-rose-300 bg-rose-950/60 py-1.5 px-3 rounded-lg border border-rose-500/20"
            >
              {errorMsg}
            </motion.p>
          )}

          {/* Envelope-shaped Unlock Button */}
          <button
            type="submit"
            className="w-full relative group overflow-hidden artistic-btn-primary font-semibold py-3.5 px-6 rounded-2xl transition-all shadow-lg active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer border border-pink-400/20"
          >
            <span className="relative z-10 flex items-center gap-2 text-white">
              Unlock the Surprise
              <Heart className="fill-white" size={16} />
            </span>
          </button>
        </motion.form>

        {/* Toggle Clue Button */}
        <div className="mt-6 pt-4 border-t border-white/5 flex flex-col items-center">
          <button
            onClick={() => setShowClue(!showClue)}
            className="text-xs text-pink-300/70 hover:text-pink-300 flex items-center gap-1 transition-colors"
          >
            <HelpCircle size={12} />
            Need a little hint, cutie?
          </button>
          
          {showClue && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-2 text-xs text-pink-200/85 bg-pink-950/30 p-2.5 rounded-xl border border-pink-500/10 leading-relaxed font-sans"
            >
              💖 Try entering your nickname: <span className="font-bold text-pink-300">shrijuuu</span> or just <span className="font-bold text-pink-300">love</span>!
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
