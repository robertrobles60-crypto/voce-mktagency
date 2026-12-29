import React from 'react';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  Users,
  Compass,
  LineChart,
  MapPin,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

interface AboutSectionProps {
  onOpenProject: () => void;
  onNavigateContact?: () => void;
}

const pillars = [
  {
    icon: Users,
    title: 'Trato Directo y Talento Senior',
    description:
      'Tu marca es dirigida y ejecutada por especialistas senior que entienden tanto la estética como los objetivos comerciales de tu negocio.',
    tag: 'BOUTIQUE REAL',
  },
  {
    icon: ShieldCheck,
    title: 'Estrategia con Propósito',
    description:
      'No hacemos marketing por hacer. Cada decisión creativa, campaña y solución tecnológica responde a un objetivo claro de crecimiento.',
    tag: 'ENFOQUE TOTAL',
  },
  {
    icon: LineChart,
    title: 'Creatividad + Tecnología + Datos',
    description:
      'Unimos branding de alto nivel, diseño web orientado a conversión, marketing digital e inteligencia artificial en un solo ecosistema.',
    tag: 'CRECIMIENTO',
  },
  {
    icon: Compass,
    title: 'Transparencia y Visión Global',
    description:
      'Nacemos en Barcelona con alcance global. Mantienes el control total de tus activos digitales, métricas y resultados en todo momento.',
    tag: 'BCN · GLOBAL',
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({
  onOpenProject,
  onNavigateContact,
}) => {
  return (
    <section id="nosotros" className="relative py-24 px-6 md:px-12 bg-[#060606] border-t border-white/10 text-white overflow-hidden">
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-coral/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Positioning Header */}
        <div className="max-w-4xl mb-16">
          <div className="flex items-center space-x-2 text-xs font-mono text-coral uppercase tracking-[0.25em] mb-4">
            <span className="w-2 h-2 rounded-full bg-coral inline-block animate-pulse" />
            <span>VOCÈ · AGENCIA BOUTIQUE DE MARKETING &amp; CRECIMIENTO DIGITAL</span>
          </div>

          <p className="text-xs font-mono uppercase tracking-[0.25em] text-white/45 mb-2">
            Our vision
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight leading-[1.08] text-white">
            Construimos marcas con identidad, experiencias digitales con propósito y estrategias diseñadas para{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-coral via-orange-400 to-amber-300">
              crecer.
            </span>
          </h2>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-mono uppercase tracking-[0.2em]">
            <span className="text-white/80">THINK DIFFERENT. BUILD SMARTER. GROW FASTER.</span>
            <span className="text-coral">•</span>
            <span className="text-coral">BARCELONA · GLOBAL REACH</span>
          </div>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-8 rounded-[2.25rem] bg-white/[0.02] border border-white/10 hover:border-coral/40 transition-all backdrop-blur-sm group"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-coral group-hover:bg-coral group-hover:text-black transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-mono tracking-widest uppercase text-white/50 px-3 py-1 rounded-full bg-white/5 border border-white/5">
                    {pillar.tag}
                  </span>
                </div>

                <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-coral transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-xs md:text-sm text-white/65 leading-relaxed font-light">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Barcelona Atelier Box */}
        <div className="p-8 md:p-12 rounded-[2.5rem] bg-gradient-to-br from-white/[0.04] to-black border border-white/10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Calle+de+la+Energia+5,+Sants-Montjuic,+08038,+Barcelona"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-xs font-mono text-coral uppercase tracking-wider bg-coral/10 border border-coral/20 hover:border-coral/60 px-3 py-1 rounded-full transition-colors"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Calle de la Energía 5, Sants-Montjuïc, 08038 • Barcelona</span>
            </a>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white">
              ¿Listo para conversar sobre tu proyecto?
            </h3>
            <p className="text-xs md:text-sm text-white/65 leading-relaxed">
              Trabajamos desde Barcelona con marcas ambiciosas a nivel local e internacional. Hablemos de tu visión y tracemos el siguiente paso de tu crecimiento digital.
            </p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs font-mono text-white/70">
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-coral" />
                <span>Sants-Montjuïc, Barcelona</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-coral" />
                <span>Presencial &amp; Global Reach</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <button
              onClick={onNavigateContact}
              className="px-6 py-3 rounded-full bg-white/5 border border-white/15 hover:border-coral/50 text-white font-mono text-xs uppercase tracking-wider hover:bg-white/10 transition-all text-center cursor-pointer"
            >
              Ver Contacto
            </button>
            <button
              onClick={onOpenProject}
              className="px-7 py-3 rounded-full bg-gradient-to-r from-coral to-[#ff3b0f] hover:from-[#ff6d4d] hover:to-coral text-white font-display font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center space-x-2 shadow-lg shadow-coral/25 cursor-pointer active:scale-95"
            >
              <span>Impulsa tu marca</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
