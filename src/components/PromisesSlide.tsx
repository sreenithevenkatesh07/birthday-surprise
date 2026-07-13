import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles, Plus, Trash2, CheckCircle, Flame, ShieldAlert, Compass } from 'lucide-react';

interface PromiseItem {
  id: string;
  title: string;
  description: string;
  category: string;
  isSealed: boolean;
}

const DEFAULT_PROMISES: PromiseItem[] = [
  {
    id: 'promise-1',
    title: 'To Stand By Your Side',
    description: 'I promise to be your biggest supporter, cheering you on in all of your dreams, and being your safest anchor through life’s wildest waves.',
    category: 'Support',
    isSealed: false
  },
  {
    id: 'promise-2',
    title: 'To Keep You Laughing',
    description: 'I promise to bring light and laughter to your days, telling silly jokes when you are tired, and making sure your beautiful smile never fades.',
    category: 'Joy',
    isSealed: false
  },
  {
    id: 'promise-3',
    title: 'To Speak with Gentleness',
    description: 'I promise to listen to you with an open heart, to share cozy silences, and to speak with kindness and appreciation every single day.',
    category: 'Trust',
    isSealed: false
  },
  {
    id: 'promise-4',
    title: 'To Love You Unconditionally',
    description: 'I promise to choose you every single day, with all my heart, through all of life’s seasons, growing older and happier with you.',
    category: 'Forever',
    isSealed: false
  }
];

export default function PromisesSlide() {
  const [promises, setPromises] = useState<PromiseItem[]>(() => {
    const saved = localStorage.getItem('shriju_promises');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_PROMISES;
      }
    }
    return DEFAULT_PROMISES;
  });

  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState('Forever');
  const [showAddForm, setShowAddForm] = useState(false);
  const [sealedAnimationId, setSealedAnimationId] = useState<string | null>(null);

  // For floating hearts animation when sealing a promise
  const [floatingHearts, setFloatingHearts] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    localStorage.setItem('shriju_promises', JSON.stringify(promises));
  }, [promises]);

  const handleSealPromise = (id: string, e: React.MouseEvent) => {
    // Generate floating hearts at click coordinates
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newHearts = Array.from({ length: 6 }).map((_, i) => ({
      id: Date.now() + i,
      x: x + (Math.random() * 60 - 30),
      y: y + (Math.random() * -60 - 10)
    }));

    setFloatingHearts(prev => [...prev, ...newHearts]);
    setPromises(prev =>
      prev.map(p => (p.id === id ? { ...p, isSealed: !p.isSealed } : p))
    );

    // Clean up hearts after 1.5 seconds
    setTimeout(() => {
      setFloatingHearts(prev => prev.filter(h => !newHearts.some(nh => nh.id === h.id)));
    }, 1500);
  };

  const handleAddPromise = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDesc.trim()) return;

    const newPromise: PromiseItem = {
      id: `promise-custom-${Date.now()}`,
      title: newTitle.trim(),
      description: newDesc.trim(),
      category: newCategory,
      isSealed: false
    };

    setPromises(prev => [...prev, newPromise]);
    setNewTitle('');
    setNewDesc('');
    setShowAddForm(false);
  };

  const handleDeletePromise = (id: string) => {
    setPromises(prev => prev.filter(p => p.id !== id));
  };

  const handleResetPromises = () => {
    setPromises(DEFAULT_PROMISES);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Support': return <Compass className="text-pink-300" size={16} />;
      case 'Joy': return <Flame className="text-amber-300" size={16} />;
      case 'Trust': return <CheckCircle className="text-pink-300" size={16} />;
      default: return <Sparkles className="text-pink-300" size={16} />;
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-center py-16 px-4 relative overflow-hidden z-10">
      <div className="w-full max-w-5xl mx-auto text-center text-white relative z-10">
        
        {/* Main Title & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-pink-500/25 border border-pink-500/30 text-pink-300 rounded-full text-xs font-semibold uppercase tracking-wider mb-2">
            <Heart size={12} className="fill-pink-300" />
            Our Loving Covenant
          </span>
          <h2 className="font-playfair italic font-bold text-5xl md:text-6xl artistic-text-gradient">
            Our Sweet Promises
          </h2>
          <p className="text-xs md:text-sm text-pink-100/75 max-w-md mx-auto mt-2">
            A sacred collection of vows, promises, and dreams that I make to you, Shrijuuu. Choose to seal each promise with a heart!
          </p>
        </motion.div>

        {/* Promises Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 px-4 max-w-4xl mx-auto">
          <AnimatePresence mode="popLayout">
            {promises.map((promise) => (
              <motion.div
                key={promise.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{ duration: 0.5 }}
                className={`artistic-glass-panel rounded-[32px] p-6 text-left relative overflow-hidden flex flex-col justify-between min-h-[190px] border ${
                  promise.isSealed ? 'border-pink-500/40 shadow-lg shadow-pink-500/10' : 'border-white/10'
                }`}
              >
                {/* Float-up Hearts inside card relative container */}
                {floatingHearts.map((heart) => (
                  <motion.div
                    key={heart.id}
                    initial={{ opacity: 1, y: heart.y, x: heart.x, scale: 1 }}
                    animate={{ opacity: 0, y: heart.y - 100, x: heart.x + (Math.random() * 40 - 20), scale: 1.5 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                    className="absolute pointer-events-none text-pink-500 z-50"
                  >
                    <Heart size={16} className="fill-pink-500" />
                  </motion.div>
                ))}

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-wider text-pink-200">
                      {getCategoryIcon(promise.category)}
                      {promise.category}
                    </span>
                    {promise.id.startsWith('promise-custom') && (
                      <button
                        onClick={() => handleDeletePromise(promise.id)}
                        className="text-pink-300/40 hover:text-red-400 p-1 rounded-full transition-colors cursor-pointer"
                        title="Remove Promise"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>

                  <h3 className="font-playfair italic font-semibold text-xl text-white mb-2">
                    {promise.title}
                  </h3>
                  <p className="text-xs md:text-sm text-pink-100/80 leading-relaxed font-sans">
                    {promise.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[10px] text-pink-300/50">
                    {promise.isSealed ? '🔒 Sealed with Love' : '🔓 Unsealed'}
                  </span>

                  <button
                    onClick={(e) => handleSealPromise(promise.id, e)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                      promise.isSealed
                        ? 'bg-pink-500 text-white shadow-md shadow-pink-500/25'
                        : 'bg-white/5 hover:bg-white/10 text-pink-300 border border-white/10'
                    }`}
                  >
                    <Heart size={12} className={promise.isSealed ? 'fill-white text-white' : ''} />
                    {promise.isSealed ? 'Sealed!' : 'Seal Heart'}
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Action Controls */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-2 artistic-btn-primary py-2.5 px-6 rounded-full text-xs font-semibold transition-all cursor-pointer text-white"
          >
            <Plus size={14} />
            Write Our Own Promise
          </button>
          
          <button
            onClick={handleResetPromises}
            className="text-xs text-pink-300/60 hover:text-pink-300 transition-colors py-2.5 px-4 border border-pink-500/25 rounded-full cursor-pointer hover:bg-pink-500/10"
          >
            Reset Promises
          </button>
        </div>

        {/* Write Custom Promise Modal / Form */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 artistic-glass-panel rounded-[24px] p-5 max-w-md mx-auto text-left"
            >
              <h3 className="text-sm font-semibold text-pink-200 mb-3 flex items-center gap-1.5">
                <Heart size={14} className="fill-pink-200" /> Vow to Each Other
              </h3>

              <form onSubmit={handleAddPromise} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-pink-300/70 mb-1">
                    Promise Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g., To make cozy breakfast together..."
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-pink-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-pink-300/70 mb-1">
                    Promise Description
                  </label>
                  <textarea
                    required
                    placeholder="Write a sweet reason or detail..."
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    rows={2}
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-pink-500 transition-colors resize-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-wider text-pink-300/70 mb-1">
                    Vow Category
                  </label>
                  <div className="flex gap-2">
                    {['Support', 'Joy', 'Trust', 'Forever'].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setNewCategory(cat)}
                        className={`px-3 py-1 rounded-full text-[10px] font-semibold cursor-pointer transition-all ${
                          newCategory === cat
                            ? 'bg-pink-500/30 text-pink-200 border border-pink-500/55'
                            : 'bg-white/5 text-pink-300/60 border border-white/5 hover:bg-white/10'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    disabled={!newTitle || !newDesc}
                    className="flex-1 bg-[#ff4d6d] hover:bg-[#ff4d6d]/90 disabled:opacity-50 text-white font-semibold py-2.5 rounded-lg text-xs transition-colors cursor-pointer shadow-md shadow-[#ff4d6d]/25"
                  >
                    Seal Vow
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-4 bg-white/5 hover:bg-white/10 text-pink-200 rounded-lg text-xs transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
