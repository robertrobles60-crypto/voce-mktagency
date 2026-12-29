import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Menu as MenuIcon,
  Clock,
  MapPin,
  Globe,
  ArrowUpRight,
  X,
  Sparkles,
  Phone,
  MessageCircle,
} from 'lucide-react';

interface HeaderProps {
  onOpenProject: () => void;
  onOpenChat: () => void;
  ambientGlowColor: string;
  setAmbientGlowColor: (color: string) => void;
  onNavigateSection?: (sectionId: string) => void;
}

const navItems = [
  { label: 'Inicio', tag: 'VOCÈ · Index', id: 'hero' },
  { label: 'Servicios', tag: '4 Áreas de Impacto', id: 'servicios' },
  { label: 'Nuestro Trabajo', tag: 'Casos de Éxito', id: 'trabajo' },
  { label: 'Nosotros', tag: 'Our Vision', id: 'nosotros' },
  { label: 'Bio', tag: 'Robert Robles', id: 'bio' },
  { label: 'Contacto', tag: 'Hablemos en BCN', id: 'contacto' },
];

const swatches = [
  { name: 'Terracota BCN (Coral)', color: 'rgba(255, 87, 51, 0.45)', hex: '#ff5733' },
  { name: 'Mediterráneo Solar', color: 'rgba(255, 120, 0, 0.45)', hex: '#ff7800' },
  { name: 'Cyber Magenta', color: 'rgba(235, 15, 120, 0.45)', hex: '#eb0f78' },
  { name: 'Verde Eléctrico', color: 'rgba(57, 255, 20, 0.4)', hex: '#39ff14' },
];

export const Header: React.FC<HeaderProps> = ({
  onOpenProject,
  onOpenChat,
  ambientGlowColor,
  setAmbientGlowColor,
  onNavigateSection,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLocationTooltip, setShowLocationTooltip] = useState(false);
  const [currentTime, setCurrentTime] = useState('11:36 AM');
  const [hoveredNav, setHoveredNav] = useState<number | null>(null);

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatted = new Intl.DateTimeFormat('es-ES', {
          timeZone: 'Europe/Madrid',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setCurrentTime(formatted);
      } catch {
        setCurrentTime('11:36:00 AM');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleNavClick = (id: string) => {
    setIsMenuOpen(false);
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header className="relative z-50 flex items-center justify-between w-full px-6 py-4 md:px-12 bg-black/50 backdrop-blur-md border-b border-white/5">
        {/* Left */}
        <div className="flex items-center space-x-3 md:space-x-4">
          <button
            onClick={() => setIsMenuOpen(true)}
            className="flex items-center space-x-2 px-4 py-2 border rounded-full border-white/10 hover:border-coral/50 bg-white/5 hover:bg-white/10 text-xs font-mono uppercase tracking-wider text-white transition-all cursor-pointer"
            aria-label="Abrir Menú de Navegación"
          >
            <MenuIcon className="w-3.5 h-3.5 text-white/80" />
            <span>Menú</span>
          </button>

          <div className="hidden lg:flex items-center space-x-2 text-xs font-mono text-white/60 bg-white/5 px-4 py-2 rounded-full border border-white/5">
            <Clock className="w-3.5 h-3.5 text-coral animate-pulse" />
            <span>/ Barcelona, España - {currentTime}</span>
          </div>
        </div>

        {/* Center: Monograma Vocè */}
        <div
          onClick={() => handleNavClick('hero')}
          className="absolute left-1/2 -translate-x-1/2 group cursor-pointer flex items-center space-x-2"
        >
          <svg
            viewBox="0 0 100 100"
            className="w-8 h-8 text-coral fill-current filter drop-shadow-[0_0_8px_rgba(255,87,51,0.6)] transition-transform duration-300 group-hover:scale-110"
            aria-label="Vocè Agency Logo"
          >
            <path d="M50 22 L22 55 L38 55 L50 41 L62 55 L78 55 Z" />
            <path
              d="M50 48 L32 70 L44 70 L50 61 L56 70 L68 70 Z"
              className="opacity-80"
            />
          </svg>
          <span className="font-display font-black text-xl tracking-wider text-white hidden sm:inline-block">
            VOCÈ
          </span>
        </div>

        {/* Right: unified controls prioritizing IMPULSA TU MARCA */}
        <div className="flex items-center space-x-2 md:space-x-3">
          {/* WhatsApp Direct icon */}
          <a
            href="https://wa.me/34663806099?text=Hola%20VOC%C3%88%2C%20hablemos%20de%20mi%20proyecto."
            target="_blank"
            rel="noopener noreferrer"
            title="Hablemos de tu proyecto por WhatsApp (+34 663 806 099)"
            aria-label="Hablemos de tu proyecto por WhatsApp"
            className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 hover:border-emerald-500/70 hover:bg-emerald-500/20 text-emerald-400 transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-emerald-500/20" />
          </a>

          {/* Location pin (Google Maps) with tooltip */}
          <div
            className="relative"
            onMouseEnter={() => setShowLocationTooltip(true)}
            onMouseLeave={() => setShowLocationTooltip(false)}
          >
            <a
              href="https://www.google.com/maps/search/?api=1&query=Calle+de+la+Energia+5,+Sants-Montjuic,+08038,+Barcelona"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setShowLocationTooltip(!showLocationTooltip)}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-coral/50 hover:bg-white/10 transition-all cursor-pointer"
              aria-label="Abrir ubicación en Google Maps: Calle de la Energía 5, Sants-Montjuïc, 08038, Barcelona"
              title="Calle de la Energía 5, Sants-Montjuïc, 08038, Barcelona"
            >
              <MapPin className="w-4 h-4 text-white/80 hover:text-coral transition-colors" />
            </a>

            <AnimatePresence>
              {showLocationTooltip && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-3 w-80 p-5 bg-black/95 border border-white/10 rounded-2xl backdrop-blur-xl shadow-2xl z-50 text-left"
                >
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-9 h-9 rounded-full bg-coral/20 border border-coral/30 flex items-center justify-center text-coral shrink-0">
                      <Globe className="w-4 h-4 text-coral" />
                    </div>
                    <div>
                      <h4 className="font-display font-semibold text-sm text-white">
                        Vocè Atelier Barcelona
                      </h4>
                      <p className="text-xs text-white/60">
                        Calle de la Energía 5, Sants-Montjuïc, 08038, Barcelona
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2 py-2.5 border-t border-b border-white/10 my-2">
                    <a
                      href="https://wa.me/34663806099"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-xs text-emerald-400 hover:text-white font-mono transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>WhatsApp: +34 663 806 099</span>
                    </a>
                    <a
                      href="tel:+34663806099"
                      className="flex items-center space-x-2 text-xs text-coral hover:text-white font-mono transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Teléfono: +34 663 806 099</span>
                    </a>
                    <a
                      href="mailto:vocemarketingagency@gmail.com"
                      className="flex items-center space-x-2 text-xs text-white/70 hover:text-coral font-mono transition-colors"
                    >
                      <span className="w-3.5 h-3.5 flex items-center justify-center font-bold text-coral">@</span>
                      <span>vocemarketingagency@gmail.com</span>
                    </a>
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-mono text-white/40 pt-1">
                    <span>LAT: 41.3563° N</span>
                    <span>LNG: 2.1386° E</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Chat with us (compact icon) */}
          <button
            onClick={onOpenChat}
            title="Asistente IA de VOCÈ"
            aria-label="Abrir Asistente IA"
            className="hidden md:flex items-center justify-center w-10 h-10 rounded-full border border-white/10 hover:border-coral/50 bg-white/5 hover:bg-white/10 text-white/80 hover:text-coral transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
          </button>

          {/* Dominant Primary CTA */}
          <button
            onClick={onOpenProject}
            className="px-5 md:px-6 py-2.5 rounded-full bg-gradient-to-r from-coral to-[#ff3b0f] hover:from-[#ff6d4d] hover:to-coral font-display font-bold text-xs tracking-wider uppercase shadow-lg shadow-coral/25 active:scale-95 transition-all text-white cursor-pointer flex items-center space-x-1.5"
          >
            <span>Impulsa tu marca</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Slide-over menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 cursor-pointer"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="fixed top-0 left-0 bottom-0 w-full max-w-md bg-black border-r border-white/10 z-50 p-6 md:p-10 flex flex-col justify-between overflow-y-auto"
            >
              {/* Header row */}
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <div className="flex items-center space-x-3">
                    <svg
                      viewBox="0 0 100 100"
                      className="w-6 h-6 text-coral fill-current filter drop-shadow-[0_0_8px_rgba(255,87,51,0.6)]"
                    >
                      <path d="M50 22 L22 55 L38 55 L50 41 L62 55 L78 55 Z" />
                      <path
                        d="M50 48 L32 70 L44 70 L50 61 L56 70 L68 70 Z"
                        className="opacity-80"
                      />
                    </svg>
                    <span className="font-display font-bold tracking-wider text-xl text-white">
                      VOCÈ
                    </span>
                    <span className="text-[10px] font-mono text-coral/80 border border-coral/30 px-2 py-0.5 rounded-full uppercase">
                      BCN · Global
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMenuOpen(false)}
                    className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer"
                    aria-label="Cerrar Menú"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Direct Action Pills in Menu */}
                <div className="mt-6 grid grid-cols-2 gap-2">
                  <a
                    href="https://wa.me/34663806099?text=Hola%20VOC%C3%88%2C%20hablemos%20de%20mi%20proyecto."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono hover:bg-emerald-500/20 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href="tel:+34663806099"
                    className="flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs font-mono hover:bg-white/10 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-coral" />
                    <span>Llamar</span>
                  </a>
                </div>

                {/* Ambient glow card */}
                <div className="mt-5 p-4 bg-white/5 border border-white/5 rounded-xl">
                  <div className="flex items-center space-x-2 text-[10px] font-mono tracking-widest text-white/60 uppercase mb-3">
                    <Sparkles className="w-3.5 h-3.5 text-coral animate-spin-slow" />
                    <span>PERSONALIZAR RESPLANDOR AMBIENTAL</span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {swatches.map((s) => {
                      const isActive = ambientGlowColor === s.color;
                      return (
                        <button
                          key={s.name}
                          onClick={() => setAmbientGlowColor(s.color)}
                          title={s.name}
                          className={`h-9 rounded-lg border flex items-center justify-center transition-all cursor-pointer ${
                            isActive
                              ? 'border-white scale-110 shadow-lg'
                              : 'border-white/10 opacity-65 hover:opacity-100'
                          }`}
                          style={{ backgroundColor: s.hex }}
                        >
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Nav list */}
                <nav className="mt-6 space-y-3">
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 }}
                      onMouseEnter={() => setHoveredNav(index)}
                      onMouseLeave={() => setHoveredNav(null)}
                      onClick={() => handleNavClick(item.id)}
                      className="group cursor-pointer flex items-baseline justify-between py-2 border-b border-white/5"
                    >
                      <span className="text-2xl md:text-3xl font-display font-semibold text-white/80 group-hover:text-white transition-all duration-200 transform group-hover:translate-x-2">
                        {item.label}
                      </span>
                      <span
                        className={`text-xs font-mono text-coral transition-opacity duration-200 ${
                          hoveredNav === index ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        // {item.tag}
                      </span>
                    </motion.div>
                  ))}
                </nav>
              </div>

              {/* Footer with Socials */}
              <div className="pt-6 border-t border-white/10 space-y-3">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-white/60">
                  <a
                    href="https://www.instagram.com/vocedigitalgrowthagency?fqnt=ZTJlc3hiOWlmcW9w"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-coral transition-colors"
                  >
                    Instagram
                  </a>
                  <span>/</span>
                  <a
                    href="https://www.facebook.com/share/1Fpu3cwMc9/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-coral transition-colors"
                  >
                    Facebook
                  </a>
                  <span>/</span>
                  <a
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-coral transition-colors"
                  >
                    TikTok
                  </a>
                  <span>/</span>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-coral transition-colors"
                  >
                    YouTube
                  </a>
                </div>
                <div className="text-[11px] text-white/40 font-mono space-y-0.5">
                  <p>© 2026 VOCÈ — Agencia Boutique de Marketing &amp; Crecimiento Digital.</p>
                  <p>Calle de la Energía 5, Sants-Montjuïc, 08038, Barcelona.</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
