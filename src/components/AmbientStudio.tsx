import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sliders, RefreshCw } from 'lucide-react';

interface AmbientStudioProps {
  isOpen: boolean;
  onToggle: () => void;
  ambientGlowColor: string;
  setAmbientGlowColor: (color: string) => void;
  glowSize: number;
  setGlowSize: (size: number) => void;
  glowIntensity: number;
  setGlowIntensity: (intensity: number) => void;
}

const colorPresets = [
  { name: 'Coral', color: 'rgba(255, 87, 51, 0.45)', hex: '#ff5733' },
  { name: 'Red-Orange', color: 'rgba(255, 69, 0, 0.45)', hex: '#ff4500' },
  { name: 'Purple', color: 'rgba(138, 43, 226, 0.45)', hex: '#8a2be2' },
  { name: 'Blue', color: 'rgba(0, 191, 255, 0.45)', hex: '#00bfff' },
  { name: 'Green', color: 'rgba(57, 255, 20, 0.45)', hex: '#39ff14' },
];

export const AmbientStudio: React.FC<AmbientStudioProps> = ({
  isOpen,
  onToggle,
  ambientGlowColor,
  setAmbientGlowColor,
  glowSize,
  setGlowSize,
  glowIntensity,
  setGlowIntensity,
}) => {
  const handleReset = () => {
    setAmbientGlowColor('rgba(255, 87, 51, 0.45)');
    setGlowSize(80);
    setGlowIntensity(1);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.2 }}
            className="mb-3 p-5 bg-black/95 border border-white/10 rounded-2xl w-64 backdrop-blur-xl shadow-2xl space-y-4"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <span className="font-display font-bold text-xs text-white uppercase tracking-wider">
                Ambient Light Studio
              </span>
              <button
                type="button"
                onClick={handleReset}
                title="Reset to defaults"
                className="text-white/40 hover:text-coral transition-colors p-1 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Color swatches */}
            <div>
              <span className="text-[10px] font-mono tracking-widest text-white/50 uppercase block mb-2">
                CHOOSE AMBIENT COLOR
              </span>
              <div className="flex items-center justify-between gap-1.5">
                {colorPresets.map((preset) => {
                  const isActive = ambientGlowColor === preset.color;
                  return (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => setAmbientGlowColor(preset.color)}
                      title={preset.name}
                      className={`w-8 h-8 rounded-full border transition-all cursor-pointer flex items-center justify-center ${
                        isActive
                          ? 'border-white scale-110 shadow-lg'
                          : 'border-white/10 opacity-70 hover:opacity-100 hover:scale-105'
                      }`}
                      style={{ backgroundColor: preset.hex }}
                    >
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-white shadow-sm" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Glow Radius */}
            <div>
              <div className="flex justify-between items-center text-[10px] font-mono text-white/60 mb-1">
                <span>GLOW RADIUS</span>
                <span className="text-coral">{glowSize}%</span>
              </div>
              <input
                type="range"
                min="40"
                max="150"
                value={glowSize}
                onChange={(e) => setGlowSize(Number(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-coral"
              />
            </div>

            {/* Intensity / Range */}
            <div>
              <div className="flex justify-between items-center text-[10px] font-mono text-white/60 mb-1">
                <span>INTENSITY / RANGE</span>
                <span className="text-coral">{glowIntensity.toFixed(1)}x</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="2.0"
                step="0.1"
                value={glowIntensity}
                onChange={(e) => setGlowIntensity(Number(e.target.value))}
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-coral"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Controller Toggle Button */}
      <button
        type="button"
        onClick={onToggle}
        aria-label="Toggle Ambient Light Studio"
        title="Ambient Light Controls"
        className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all cursor-pointer shadow-lg active:scale-90 ${
          isOpen
            ? 'bg-coral border-coral text-black scale-105 shadow-coral/30'
            : 'bg-black/80 border-white/15 text-white/80 hover:text-white hover:border-coral/50 backdrop-blur-md'
        }`}
      >
        <Sliders className="w-4 h-4" />
      </button>
    </div>
  );
};
