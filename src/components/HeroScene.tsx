import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import { GamerTitle } from './GamerTitle';
import { Header } from './Header';
import { LeftInfoBlock } from './LeftInfoBlock';
import { RightInfoBlock } from './RightInfoBlock';
import { AmbientStudio } from './AmbientStudio';
import { SoundToggle } from './SoundToggle';
import { ProjectModal } from './ProjectModal';
import { ChatDrawer } from './ChatDrawer';
import { ServicesSection } from './ServicesSection';
import { PortfolioSection } from './PortfolioSection';
import { AboutSection } from './AboutSection';
import { BioSection } from './BioSection';
import { ContactSection } from './ContactSection';
import { MessageCircle, Phone, FileText } from 'lucide-react';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_3Bd1EO6EIHxSqCgleKKy9qZ3l1v/hf_20260708_013819_edaa01af-a48e-49c8-a167-17787c36d012.mp4';

export const HeroScene: React.FC = () => {
  // Shared Ambient Glow state
  const [ambientGlowColor, setAmbientGlowColor] = useState<string>(
    'rgba(255, 87, 51, 0.45)'
  );
  const [glowSize, setGlowSize] = useState<number>(80);
  const [glowIntensity, setGlowIntensity] = useState<number>(1);

  // Modals & Panels state
  const [isProjectOpen, setIsProjectOpen] = useState<boolean>(false);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [showGlowControls, setShowGlowControls] = useState<boolean>(false);

  // Video scrub refs & state
  const heroContainerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoDuration, setVideoDuration] = useState<number>(4.0);
  const nextTargetTimeRef = useRef<number | null>(null);

  // Scroll to section helper
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Video metadata & duration handlers
  const handleUpdateDuration = () => {
    const video = videoRef.current;
    if (video && Number.isFinite(video.duration) && video.duration > 0) {
      setVideoDuration(video.duration);
    }
  };

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (video) {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        setVideoDuration(video.duration);
      }
      video.pause();
      video.currentTime = 0;
    }
  };

  // Mouse scrub handler for hero container
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = heroContainerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) return;

    const duration =
      Number.isFinite(videoDuration) && videoDuration > 0
        ? videoDuration
        : Number.isFinite(video.duration) && video.duration > 0
        ? video.duration
        : 4.0;

    const percentage = (e.clientX - rect.left) / rect.width;
    // Map comfortable zone [0.1, 0.9] to [0, 1]
    const progress = (percentage - 0.1) / 0.8;
    const clampedProgress = Math.max(0, Math.min(1, progress));
    const maxSeekableTime = Math.max(0, duration - 0.05);
    const targetTime = clampedProgress * maxSeekableTime;

    if (video.seeking) {
      nextTargetTimeRef.current = targetTime;
    } else {
      video.currentTime = targetTime;
    }
  };

  // On seeked handler to drain queued seek
  const handleSeeked = () => {
    const video = videoRef.current;
    if (video && nextTargetTimeRef.current !== null) {
      const nextTime = nextTargetTimeRef.current;
      nextTargetTimeRef.current = null;
      video.currentTime = nextTime;
    }
  };

  return (
    <div className="relative bg-black text-white font-sans selection:bg-coral selection:text-black min-h-screen">
      {/* =========================================================================
          HERO SECTION (Full Viewport Scene with Mouse-Scrubbed Video)
         ========================================================================= */}
      <section
        id="hero"
        ref={heroContainerRef}
        onMouseMove={handleMouseMove}
        className="relative h-screen bg-black text-white font-sans overflow-hidden flex flex-col justify-between"
      >
        {/* 1. z-0 Ambient Layer */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 grid-bg opacity-60 mix-blend-overlay" />

          {/* Glow blob 1 (Left) */}
          <motion.div
            className="absolute left-0 top-[20%] rounded-full filter blur-[100px]"
            style={{
              background: `radial-gradient(circle, ${ambientGlowColor} 0%, rgba(0,0,0,0) 70%)`,
              width: `${55 * glowIntensity}%`,
              height: `${55 * glowIntensity}%`,
              transform: `translate(-25%, 15%) scale(${glowSize / 100})`,
            }}
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.7, 0.85, 0.7],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Glow blob 2 (Right) */}
          <motion.div
            className="absolute right-0 top-[25%] rounded-full filter blur-[110px]"
            style={{
              background: `radial-gradient(circle, ${ambientGlowColor} 0%, rgba(0,0,0,0) 70%)`,
              width: `${50 * glowIntensity}%`,
              height: `${50 * glowIntensity}%`,
              transform: `translate(25%, -10%) scale(${glowSize / 100})`,
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.75, 0.9, 0.75],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: 1,
            }}
          />

          {/* Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-90" />
        </div>

        {/* 2. z-5 Giant Vocè Title layered under video */}
        <div className="absolute inset-x-0 top-[18%] md:top-[15%] lg:top-[12%] select-none pointer-events-none z-[5]">
          <GamerTitle />
        </div>

        {/* 3. z-10 Background Video (Mouse-scrubbed, mix-blend-screen) */}
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={handleLoadedMetadata}
          onDurationChange={handleUpdateDuration}
          onCanPlay={handleUpdateDuration}
          onSeeked={handleSeeked}
          className="absolute inset-0 w-full h-full object-cover opacity-95 mix-blend-screen pointer-events-none z-10"
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>

        {/* 4. z-20 Page Header */}
        <Header
          onOpenProject={() => setIsProjectOpen(true)}
          onOpenChat={() => setIsChatOpen(true)}
          ambientGlowColor={ambientGlowColor}
          setAmbientGlowColor={setAmbientGlowColor}
          onNavigateSection={scrollToSection}
        />

        {/* Bottom Hero Grid */}
        <main className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 pb-4 items-end pointer-events-auto">
          <div className="lg:col-span-6 xl:col-span-7">
            <LeftInfoBlock
              onOpenProject={() => setIsProjectOpen(true)}
              onOpenChat={() => setIsChatOpen(true)}
              onScrollToExplore={() => scrollToSection('servicios')}
            />
          </div>

          <div className="lg:col-span-6 xl:col-span-5 flex justify-end">
            <RightInfoBlock />
          </div>
        </main>
      </section>

      {/* =========================================================================
          SECTIONS (Servicios, Nuestro Trabajo, Nosotros, Contacto)
         ========================================================================= */}
      <ServicesSection onOpenProject={() => setIsProjectOpen(true)} />

      <PortfolioSection onOpenProject={() => setIsProjectOpen(true)} />

      <AboutSection
        onOpenProject={() => setIsProjectOpen(true)}
        onNavigateContact={() => scrollToSection('contacto')}
      />

      <BioSection />

      <ContactSection onOpenProject={() => setIsProjectOpen(true)} />

      {/* =========================================================================
          FLOATING WIDGETS & CTAs
         ========================================================================= */}
      {/* Sound Toggle (bottom-left) */}
      <SoundToggle />

      {/* Ambient Studio Controls (bottom-right) */}
      <AmbientStudio
        isOpen={showGlowControls}
        onToggle={() => setShowGlowControls((prev) => !prev)}
        ambientGlowColor={ambientGlowColor}
        setAmbientGlowColor={setAmbientGlowColor}
        glowSize={glowSize}
        setGlowSize={setGlowSize}
        glowIntensity={glowIntensity}
        setGlowIntensity={setGlowIntensity}
      />

      {/* Unified Floating CTA Strip */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center space-x-1.5 bg-black/85 backdrop-blur-xl border border-white/15 px-2.5 py-1.5 rounded-full shadow-2xl">
        <a
          href="https://wa.me/34663806099?text=Hola%20VOC%C3%88%2C%20hablemos%20de%20mi%20proyecto."
          target="_blank"
          rel="noopener noreferrer"
          title="Hablemos de tu proyecto por WhatsApp (+34 663 806 099)"
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 text-[11px] font-mono transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>

        <a
          href="tel:+34663806099"
          title="Llamar a VOCÈ Barcelona (+34 663 806 099)"
          className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          aria-label="Llamar a VOCÈ Barcelona (+34 663 806 099)"
        >
          <Phone className="w-3.5 h-3.5 text-coral" />
        </a>

        <button
          onClick={() => scrollToSection('contacto')}
          title="Solicita tu propuesta"
          className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-coral hover:bg-[#ff6d4d] text-white font-display font-bold text-[11px] uppercase tracking-wider transition-all cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Solicita tu propuesta</span>
        </button>
      </div>

      {/* =========================================================================
          MODALS & DRAWERS
         ========================================================================= */}
      <ProjectModal
        isOpen={isProjectOpen}
        onClose={() => setIsProjectOpen(false)}
      />

      <ChatDrawer
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />
    </div>
  );
};
