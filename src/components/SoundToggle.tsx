import React, { useState, useRef, useEffect } from 'react';
import { VolumeX, Volume2 } from 'lucide-react';

export const SoundToggle: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);

  const stopSynth = () => {
    oscillatorsRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Already stopped or disconnected
      }
    });
    oscillatorsRef.current = [];

    if (gainNodeRef.current) {
      try {
        gainNodeRef.current.disconnect();
      } catch {
        // Gain already disconnected
      }
      gainNodeRef.current = null;
    }

    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      try {
        audioCtxRef.current.close();
      } catch {
        // Already closed
      }
      audioCtxRef.current = null;
    }

    setIsPlaying(false);
  };

  const startSynth = async () => {
    try {
      const AudioCtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;

      const ctx = new AudioCtxClass();
      audioCtxRef.current = ctx;

      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      // Master Gain: very soft (0.02)
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.02, ctx.currentTime);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Lowpass Filter: 450Hz
      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(450, ctx.currentTime);
      lowpass.connect(masterGain);

      // Chord frequencies: [110.0, 146.83, 196.0, 293.66]
      const chordFrequencies = [110.0, 146.83, 196.0, 293.66];
      const activeOscillators: OscillatorNode[] = [];

      chordFrequencies.forEach((freq) => {
        // Main sine oscillator
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        // LFO for subtle detune chorus
        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.1 + Math.random() * 0.1, ctx.currentTime);

        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(3 + Math.random() * 3, ctx.currentTime);

        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);

        // Connect oscillator into lowpass filter
        osc.connect(lowpass);

        lfo.start();
        osc.start();

        activeOscillators.push(osc, lfo);
      });

      oscillatorsRef.current = activeOscillators;
      setIsPlaying(true);
    } catch (err) {
      console.error('AudioContext start error:', err);
      setIsPlaying(false);
    }
  };

  const toggleSound = () => {
    if (isPlaying) {
      stopSynth();
    } else {
      startSynth();
    }
  };

  useEffect(() => {
    return () => {
      stopSynth();
    };
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-40">
      <button
        type="button"
        onClick={toggleSound}
        title={isPlaying ? 'Mute ambient synthesizer' : 'Unmute ambient synthesizer'}
        className={`flex items-center space-x-2.5 px-4 py-2.5 rounded-full border text-xs font-mono tracking-wider transition-all cursor-pointer backdrop-blur-md shadow-lg active:scale-95 ${
          isPlaying
            ? 'bg-coral/10 border-coral text-coral shadow-coral/20'
            : 'bg-black/60 border-white/10 text-white/50 hover:text-white hover:border-white/20'
        }`}
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-3.5 h-3.5 animate-bounce" />
            <span>AMBIENT: ON</span>
            <div className="flex items-end space-x-0.5 h-3">
              <span
                className="w-[1.5px] bg-coral rounded-full animate-pulse"
                style={{ height: '8px', animationDelay: '100ms' }}
              />
              <span
                className="w-[1.5px] bg-coral rounded-full animate-pulse"
                style={{ height: '12px', animationDelay: '300ms' }}
              />
              <span
                className="w-[1.5px] bg-coral rounded-full animate-pulse"
                style={{ height: '6px', animationDelay: '500ms' }}
              />
            </div>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5" />
            <span>SOUND FX</span>
          </>
        )}
      </button>
    </div>
  );
};
