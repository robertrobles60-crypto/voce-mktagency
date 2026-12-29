import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  Layout,
  TrendingUp,
  Bot,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

interface ServicesSectionProps {
  onOpenProject: () => void;
}

const servicesData = [
  {
    id: 'strategic-branding',
    number: '01',
    icon: Sparkles,
    title: 'Strategic Branding',
    subtitle: 'Identidad · Posicionamiento · Diferenciación',
    description:
      'Construcción de identidad, posicionamiento y diferenciación de marcas para convertir tu propuesta en un referente reconocible y memorable.',
    deliverables: [
      'Estrategia de marca, propósito y narrativa diferencial',
      'Identidad visual, tipografías, paleta y sistema gráfico',
      'Manual de marca omnicanal para web, social y campañas',
      'Dirección de arte enfocada en percepción de alto valor',
    ],
    tag: 'MARCA',
  },
  {
    id: 'premium-web-design',
    number: '02',
    icon: Layout,
    title: 'Premium Web Design',
    subtitle: 'Experiencia · Conversión · Ventas',
    description:
      'Diseño y desarrollo de páginas web enfocadas en experiencia, conversión y ventas, con estética contemporánea y rendimiento técnico superior.',
    deliverables: [
      'Arquitectura UX/UI orientada a guiar hacia la acción',
      'Desarrollo ultrarrápido y responsive (mobile-first)',
      'Landing pages de alta conversión y optimización CRO',
      'Integraciones con analítica, CRM y embudos de venta',
    ],
    tag: 'WEB & CRO',
  },
  {
    id: 'digital-marketing',
    number: '03',
    icon: TrendingUp,
    title: 'Digital Marketing',
    subtitle: 'Contenido · Redes · Publicidad · Captación',
    description:
      'Estrategias de contenido, redes sociales, publicidad digital y captación de clientes diseñadas para escalar visibilidad, oportunidades y facturación.',
    deliverables: [
      'Campañas de captación en Meta Ads, Google Ads y TikTok',
      'Estrategia de contenidos y crecimiento en redes sociales',
      'Optimización de embudos, CAC y retorno publicitario',
      'Reporting claro orientado a negocio y nuevos clientes',
    ],
    tag: 'CRECIMIENTO',
  },
  {
    id: 'ai-automation',
    number: '04',
    icon: Bot,
    title: 'AI & Automation',
    subtitle: 'IA Aplicada · Automatización · Escala',
    description:
      'Inteligencia artificial, automatización y soluciones digitales para optimizar negocios, ahorrar tiempo operativo y multiplicar la capacidad comercial.',
    deliverables: [
      'Automatización de captación, seguimiento y CRM',
      'Asistentes con IA integrados en web y WhatsApp',
      'Flujos inteligentes de email marketing y retención',
      'Integraciones y sistemas digitales hechos a medida',
    ],
    tag: 'IA & SISTEMAS',
  },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onOpenProject,
}) => {
  const [activeServiceId, setActiveServiceId] = useState<string>('strategic-branding');

  return (
    <section id="servicios" className="relative py-24 px-6 md:px-12 bg-[#050505] border-t border-white/10 text-white">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-coral/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-orange-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-coral uppercase tracking-[0.25em] mb-3">
              <span className="w-2 h-2 rounded-full bg-coral inline-block animate-pulse" />
              <span>VOCÈ · BARCELONA · GLOBAL REACH</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight uppercase">
              Qué Hacemos para <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-coral to-orange-400">
                Impulsar tu Marca
              </span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-sm md:text-base text-white/65 leading-relaxed font-light">
              No hacemos marketing por hacer. Cuatro disciplinas integradas para construir marcas sólidas, visibilidad real y nuevas oportunidades de negocio.
            </p>
            <div className="mt-4 text-[11px] font-mono text-white/40 tracking-[0.2em] uppercase">
              THINK DIFFERENT. BUILD SMARTER. GROW FASTER.
            </div>
          </div>
        </div>

        {/* 2x2 Core Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {servicesData.map((service, index) => {
            const Icon = service.icon;
            const isSelected = activeServiceId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                onClick={() => setActiveServiceId(service.id)}
                className={`relative p-8 rounded-[2.25rem] border transition-all duration-300 flex flex-col justify-between cursor-pointer group backdrop-blur-sm ${
                  isSelected
                    ? 'bg-white/[0.04] border-coral shadow-[0_0_35px_rgba(255,87,51,0.16)]'
                    : 'bg-white/[0.02] border-white/10 hover:border-white/25 hover:bg-white/[0.03]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'bg-coral text-black shadow-lg shadow-coral/30'
                            : 'bg-white/5 border border-white/10 text-coral group-hover:bg-coral/20'
                        }`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-2xl font-bold text-white/25 group-hover:text-coral transition-colors">
                        {service.number}.
                      </span>
                    </div>
                    <span className="text-[10px] font-mono tracking-widest uppercase px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60">
                      {service.tag}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-1 group-hover:text-coral transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs font-mono text-coral/90 uppercase tracking-wider mb-3">
                    {service.subtitle}
                  </p>
                  <p className="text-sm text-white/70 leading-relaxed font-light mb-6">
                    {service.description}
                  </p>

                  <div className="space-y-2.5 border-t border-white/5 pt-5 mb-7">
                    {service.deliverables.map((d, i) => (
                      <div key={i} className="flex items-start space-x-2.5 text-xs md:text-sm text-white/75">
                        <CheckCircle2 className="w-4 h-4 text-coral mt-0.5 shrink-0" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenProject();
                    }}
                    className="w-full py-3 px-5 rounded-full bg-white/5 hover:bg-coral hover:text-black border border-white/10 text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-center space-x-2 text-white group-hover:border-coral/50 cursor-pointer"
                  >
                    <span>Solicita tu propuesta</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Global CTA Banner */}
        <div className="mt-14 p-8 md:p-10 rounded-[2.5rem] bg-gradient-to-r from-coral/20 via-black to-orange-950/20 border border-coral/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-mono tracking-widest text-coral uppercase">
              // ESTRATEGIA A MEDIDA
            </span>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white">
              Construyamos el próximo salto de tu marca.
            </h3>
            <p className="text-xs md:text-sm text-white/65 max-w-xl">
              Cuéntanos tu objetivo de ventas, visibilidad o posicionamiento y diseñamos una hoja de ruta clara con impacto medible.
            </p>
          </div>
          <button
            onClick={onOpenProject}
            className="shrink-0 px-8 py-3.5 rounded-full bg-gradient-to-r from-coral to-[#ff3b0f] hover:from-[#ff6d4d] hover:to-coral text-white font-display font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-xl shadow-coral/25 active:scale-95 cursor-pointer"
          >
            Impulsa tu marca
          </button>
        </div>
      </div>
    </section>
  );
};
