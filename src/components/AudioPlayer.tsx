/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Music, Volume2, VolumeX, SkipForward, Info } from 'lucide-react';

interface Track {
  name: string;
  url: string; // "synth" for procedurally synthesized music
  description: string;
}

const TRACKS: Track[] = [
  {
    name: 'Dreamy Lofi Synth 🌸',
    url: 'synth',
    description: 'Cozy procedural synthesizer chords (offline-safe)'
  },
  {
    name: 'Gentle Music Box ✨',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', // Backup demo MP3 (will play sweet guitar/piano)
    description: 'Lovely instrumental acoustic melody'
  }
];

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.3);
  const [showTooltip, setShowTooltip] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthIntervalRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  // Procedural Web Audio Synth for "Dreamy Lofi Synth"
  const startSynth = () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Cozy romantic chord progression in C/Am (soft, emotional)
      // Chords: Cmaj9 -> Am9 -> Fmaj7 -> Gsus4
      const chords = [
        [130.81, 164.81, 196.00, 246.94, 293.66], // C3, E3, G3, B3, D4 (Cmaj9)
        [110.00, 130.81, 164.81, 196.00, 293.66], // A2, C3, E3, G3, D4 (Am9)
        [87.31, 130.81, 174.61, 220.00, 261.63],  // F2, C3, F3, A3, C4 (Fmaj7)
        [98.00, 146.83, 196.00, 293.66, 349.23],  // G2, D3, G3, D4, F4 (Gsus4)
      ];

      let chordIndex = 0;

      const playChordNotes = () => {
        const notes = chords[chordIndex];
        const now = ctx.currentTime;

        // Create a custom filter for low-pass warmth (lofi vibe)
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(600, now);
        filter.Q.setValueAtTime(1, now);
        filter.connect(ctx.destination);

        // Play each note in the chord with slightly staggered timings (arpeggiated)
        notes.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gainNode = ctx.createGain();

          osc.type = 'sine'; // super warm and soft
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);

          // Envelope for soft attack and beautiful long release
          gainNode.gain.setValueAtTime(0, now);
          gainNode.gain.linearRampToValueAtTime(volume * 0.15, now + idx * 0.08 + 1.2); // soft attack
          gainNode.gain.setValueAtTime(volume * 0.15, now + 4.5);
          gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 6.5); // long release

          osc.connect(gainNode);
          gainNode.connect(filter);

          osc.start(now + idx * 0.08);
          osc.stop(now + 6.5);
        });

        chordIndex = (chordIndex + 1) % chords.length;
      };

      // Play immediate chord
      playChordNotes();

      // Schedule chords every 7 seconds
      synthIntervalRef.current = window.setInterval(playChordNotes, 7000);
    } catch (err) {
      console.warn('Web Audio synthesis failed:', err);
    }
  };

  const stopSynth = () => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
  };

  const playMusic = () => {
    setIsPlaying(true);
    if (currentTrack.url === 'synth') {
      stopSynth();
      startSynth();
    } else {
      stopSynth();
      if (audioRef.current) {
        audioRef.current.play().catch(err => {
          console.warn('Audio play failed, switching to synth fallback:', err);
          startSynth();
        });
      }
    }
  };

  const pauseMusic = () => {
    setIsPlaying(false);
    stopSynth();
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  const togglePlay = () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  };

  const handleNextTrack = () => {
    const nextIndex = (currentTrackIndex + 1) % TRACKS.length;
    pauseMusic();
    setCurrentTrackIndex(nextIndex);
    // Auto play next track after brief state update
    setTimeout(() => {
      setIsPlaying(true);
    }, 50);
  };

  // Keep volume updated on audio element and synth
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Handle track changing
  useEffect(() => {
    if (isPlaying) {
      playMusic();
    }
  }, [currentTrackIndex]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopSynth();
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Visual audio tooltip / track info */}
      {showTooltip && (
        <div className="bg-rose-950/80 backdrop-blur-md border border-pink-500/30 text-white rounded-xl p-3 shadow-xl max-w-xs text-xs animate-in fade-in slide-in-from-bottom-2 duration-300">
          <p className="font-semibold text-pink-300 mb-0.5">{currentTrack.name}</p>
          <p className="text-pink-100/75 leading-relaxed">{currentTrack.description}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-[10px] text-pink-400">Volume:</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-24 h-1 bg-pink-900 rounded-lg appearance-none cursor-pointer accent-pink-500"
            />
          </div>
        </div>
      )}

      <div className="flex items-center gap-2">
        {/* Info Toggle */}
        <button
          onClick={() => setShowTooltip(!showTooltip)}
          className="p-2 bg-rose-950/40 hover:bg-rose-900/60 backdrop-blur-md border border-pink-500/20 text-pink-300 rounded-full transition-all shadow-md"
          title="Audio Settings"
        >
          <Info size={16} />
        </button>

        {/* Skip Track */}
        <button
          onClick={handleNextTrack}
          className="p-2 bg-rose-950/40 hover:bg-rose-900/60 backdrop-blur-md border border-pink-500/20 text-pink-300 rounded-full transition-all shadow-md"
          title="Next Track"
        >
          <SkipForward size={16} />
        </button>

        {/* Play/Pause Main Button */}
        <button
          onClick={togglePlay}
          className={`flex items-center justify-center p-3 rounded-full transition-all duration-300 shadow-lg border ${
            isPlaying
              ? 'bg-gradient-to-r from-pink-500 to-rose-600 text-white border-pink-400/40 shadow-pink-500/20 animate-pulse'
              : 'bg-rose-950/60 text-pink-300 border-pink-500/30 hover:bg-rose-900/60'
          }`}
          title={isPlaying ? 'Mute Music' : 'Play Romantic Music'}
        >
          {isPlaying ? (
            <div className="flex items-center gap-1.5">
              <Volume2 size={18} />
              {/* Music visualizer bars */}
              <div className="flex items-end gap-0.5 h-3">
                <span className="w-0.5 bg-white rounded-full animate-[bounce_1s_infinite_100ms]" style={{ height: '60%' }} />
                <span className="w-0.5 bg-white rounded-full animate-[bounce_0.8s_infinite_300ms]" style={{ height: '90%' }} />
                <span className="w-0.5 bg-white rounded-full animate-[bounce_1.2s_infinite_0ms]" style={{ height: '40%' }} />
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <VolumeX size={18} />
              <span className="text-xs font-semibold px-0.5">Music Off</span>
            </div>
          )}
        </button>
      </div>

      {/* Hidden audio element for audio files */}
      {currentTrack.url !== 'synth' && (
        <audio
          ref={audioRef}
          src={currentTrack.url}
          loop
          className="hidden"
          crossOrigin="anonymous"
        />
      )}
    </div>
  );
}
