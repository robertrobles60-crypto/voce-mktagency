import React from 'react';
import { ArrowDown, ArrowUpRight, MessageCircle } from 'lucide-react';

interface LeftInfoBlockProps {
  onOpenProject: () => void;
  onOpenChat: () => void;
  onScrollToExplore?: () => void;
}

export const LeftInfoBlock: React.FC<LeftInfoBlockProps> = ({
  onOpenProject,
  onScrollToExplore,
}) => {
  return (
    <div className="flex flex-col items-start space-y-4 md:space-y-5 max-w-xl">
      {/* Positioning badge (replaces unverified client count) */}
      <div className="flex items-center space-x-2.5 bg-white/5 border border-white/10 rounded-full px-3.5 py-1.5 w-fit backdrop-blur-md">
        <span className="w-1.5 h-1.5 rounded-full bg-coral animate-pulse" />
        <span className="text-[10px] sm:text-[11px] font-mono tracking-[0.2em] text-white/85 uppercase">
          VOCÈ · Barcelona · Global Reach
        </span>
      </div>

      {/* Main Headline & Value Proposition */}
      <div className="space-y-3 select-none">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-extrabold tracking-tight leading-[1.06] text-white">
          Convierte tu visión en una{' '}
          <span className="text-coral">marca que deja huella.</span>
        </h2>

        <p className="text-sm md:text-base text-white/75 font-light leading-relaxed max-w-lg">
          Estrategia, creatividad y tecnología para impulsar tu crecimiento digital.
        </p>

        {/* Growth tagline */}
        <p className="text-[10px] font-mono tracking-[0.22em] text-white/40 uppercase pt-0.5">
          Think Different. Build Smarter. Grow Faster.
        </p>
      </div>

      {/* Unified CTA hierarchy: primary leads clearly */}
      <div className="flex flex-col sm:flex-row sm:items-center flex-wrap gap-2.5 pt-1 w-full sm:w-auto">
        <button
          onClick={onOpenProject}
          className="px-7 py-3 rounded-full bg-gradient-to-r from-coral to-[#ff3b0f] hover:from-[#ff6d4d] hover:to-coral font-display font-bold text-xs sm:text-sm tracking-wider uppercase shadow-xl shadow-coral/25 active:scale-95 transition-all text-white cursor-pointer flex items-center justify-center space-x-2"
        >
          <span>Impulsa tu marca</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>

        {onScrollToExplore && (
          <button
            onClick={onScrollToExplore}
            className="px-5 py-3 border rounded-full border-white/15 hover:border-coral/60 bg-white/5 hover:bg-white/10 text-[11px] font-mono uppercase tracking-wider transition-all cursor-pointer text-white/85 hover:text-white flex items-center justify-center space-x-2"
          >
            <span>Descubre nuestros servicios</span>
            <ArrowDown className="w-3.5 h-3.5 text-coral" />
          </button>
        )}
      </div>

      {/* Subtle secondary WhatsApp link */}
      <a
        href="https://wa.me/34663806099?text=Hola%20VOC%C3%88%2C%20hablemos%20de%20mi%20proyecto."
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center space-x-2 text-[11px] font-mono uppercase tracking-wider text-emerald-400/90 hover:text-emerald-300 transition-colors pt-0.5 group"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        <span className="border-b border-emerald-400/40 group-hover:border-emerald-300 pb-0.5">
          Hablemos de tu proyecto
        </span>
      </a>
    </div>
  );
};
