import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Sparkles,
  TrendingUp,
  X,
  CheckCircle,
  Quote,
} from 'lucide-react';

interface PortfolioSectionProps {
  onOpenProject: () => void;
}

interface CaseStudy {
  id: string;
  client: string;
  city: string;
  category: 'ecommerce' | 'startups' | 'premium';
  categoryLabel: string;
  year: string;
  heroMetric: string;
  heroMetricLabel: string;
  title: string;
  description: string;
  tags: string[];
  stats: { label: string; value: string }[];
  quote: string;
  author: string;
  role: string;
  gradient: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: 'maison-gaudi',
    client: 'Maison Gaudí BCN',
    city: 'Barcelona, España',
    category: 'ecommerce',
    categoryLabel: 'Ecommerce & Moda',
    year: '2025 - 2026',
    heroMetric: '+380%',
    heroMetricLabel: 'Facturación Online en 6 meses',
    title: 'Escalabilidad Global para Firma de Moda de Lujo',
    description:
      'Reestructuramos completamente la estrategia de adquisición de pago en Meta y TikTok Ads. Diseñamos un nuevo embudo de conversión en Shopify Plus con tiempos de carga optimizados y produjimos más de 60 creatividades mensuales enfocadas en el cliente internacional.',
    tags: ['Meta Ads', 'TikTok Ads', 'Shopify Plus', 'UGC Studio'],
    stats: [
      { label: 'ROAS Promedio', value: '4.6x' },
      { label: 'Reducción del CAC', value: '-42%' },
      { label: 'Nuevos Mercados', value: 'ES, FR, DE, UK' },
    ],
    quote:
      'Vocè no se comportó como una agencia tradicional, sino como nuestros directores de crecimiento. Entendieron la sensibilidad de nuestra marca sin descuidar los números.',
    author: 'Clara Martorell',
    role: 'Fundadora & Directora Creativa',
    gradient: 'from-orange-500/20 via-coral/10 to-transparent',
  },
  {
    id: 'ona-mobility',
    client: 'Ona Mobility',
    city: 'Barcelona, España',
    category: 'startups',
    categoryLabel: 'Startups & B2B',
    year: '2025',
    heroMetric: '+215%',
    heroMetricLabel: 'Leads Cualificados B2B',
    title: 'Lanzamiento de Plataforma para Micromovilidad Eléctrica',
    description:
      'Construcción de la identidad digital y plataforma web de alta conversión. Campañas segmentadas de Google Search Ads y LinkedIn Ads orientadas a flotas corporativas en Barcelona, Madrid y Valencia, facilitando su ronda de financiación de 1.2M€.',
    tags: ['Google Ads', 'LinkedIn B2B', 'React / Webflow', 'CRO'],
    stats: [
      { label: 'Pipeline Generado', value: '1.4M€' },
      { label: 'Coste por Lead', value: '-48%' },
      { label: 'Conversión Web', value: '6.4%' },
    ],
    quote:
      'El impacto en la captación corporativa fue inmediato. La calidad visual y la precisión del embudo nos posicionó como líderes de sector en tiempo récord.',
    author: 'Marc Valls',
    role: 'COO en Ona Mobility',
    gradient: 'from-emerald-500/20 via-teal/10 to-transparent',
  },
  {
    id: 'terra-gourmet',
    client: 'Terra Gourmet',
    city: 'Girona / Barcelona',
    category: 'ecommerce',
    categoryLabel: 'Ecommerce & Moda',
    year: '2025',
    heroMetric: '+490%',
    heroMetricLabel: 'Suscriptores Mensuales Recurrentes',
    title: 'Ecosistema de Retención y Email Marketing Automatizado',
    description:
      'Diseño e implementación de un modelo de club de suscripción gastronómica. Automatizaciones avanzadas en Klaviyo con segmentación predictiva (RFM) y optimización de carritos abandonados que elevaron el LTV en un 85%.',
    tags: ['Klaviyo Automation', 'Retención LTV', 'CRO', 'Meta Ads'],
    stats: [
      { label: 'Retención a 90 días', value: '68%' },
      { label: 'Ingresos vía Email', value: '41% del total' },
      { label: 'Valor Medio Pedido', value: '+34%' },
    ],
    quote:
      'Multiplicamos el valor de cada cliente sin necesidad de gastar el doble en captación. El equipo de Vocè es oro puro.',
    author: 'Sergi Puig',
    role: 'Director General',
    gradient: 'from-amber-500/20 via-coral/10 to-transparent',
  },
  {
    id: 'artisan-clinic',
    client: 'Artisan Clinic Barcelona',
    city: 'Passeig de Gràcia, BCN',
    category: 'premium',
    categoryLabel: 'Servicios Premium',
    year: '2026',
    heroMetric: '+175%',
    heroMetricLabel: 'Citas de Alta Gama al Mes',
    title: 'Adquisición Local de Pacientes de Cirugía y Medicina Estética',
    description:
      'Estrategia de posicionamiento local de máxima exclusividad. Campañas de búsqueda exacta en Google Ads combinadas con contenido de autoridad médica y landing pages orientadas a citas privadas presenciales.',
    tags: ['Google Search', 'Branding Médico', 'Landing CRO', 'Local SEO'],
    stats: [
      { label: 'Tasa de Asistencia', value: '94%' },
      { label: 'Ticket Medio Paciente', value: '2.800€' },
      { label: 'ROAS Estimado', value: '7.8x' },
    ],
    quote:
      'Trataron nuestra clínica con la elegancia que exigimos a nuestros quirófanos. La agenda está completa para los próximos tres meses.',
    author: 'Dra. Mireia Soler',
    role: 'Directora Médica',
    gradient: 'from-purple-500/20 via-pink-500/10 to-transparent',
  },
  {
    id: 'nomada-studio',
    client: 'Nómada Arquitectura',
    city: 'Barcelona, España',
    category: 'premium',
    categoryLabel: 'Servicios Premium',
    year: '2025',
    heroMetric: '100%',
    heroMetricLabel: 'Capacidad Vendida a 8 Meses',
    title: 'Rebranding e Identidad Digital para Estudio de Arquitectura',
    description:
      'Creación de una presencia digital minimalista de alto nivel editorial. Sistema de captura de proyectos residenciales de lujo en Barcelona y la Costa Brava, atrayendo inversores internacionales.',
    tags: ['Rebranding 360°', 'Dirección de Arte', 'Portfolio Interactivo', 'PR'],
    stats: [
      { label: 'Proyectos > 500k€', value: '8 cerrados' },
      { label: 'Premios de Diseño', value: '2 galardones' },
      { label: 'Tráfico Internacional', value: '64%' },
    ],
    quote:
      'Vocè capturó la esencia geométrica de nuestro trabajo y la transformó en una máquina de atraer a los mejores clientes.',
    author: 'Eduard Font',
    role: 'Arquitecto Principal',
    gradient: 'from-blue-500/20 via-indigo-500/10 to-transparent',
  },
  {
    id: 'kroma-tech',
    client: 'Kroma Tech',
    city: 'Barcelona & London',
    category: 'startups',
    categoryLabel: 'Startups & B2B',
    year: '2025 - 2026',
    heroMetric: '+850K€',
    heroMetricLabel: 'Pipeline en 90 días',
    title: 'Account-Based Marketing (ABM) para SaaS Financiero',
    description:
      'Estrategia hiper-personalizada de prospección y anuncios dirigidos a directores financieros (CFOs) de medianas empresas en España y Reino Unido, logrando reuniones con cuentas enterprise.',
    tags: ['ABM', 'LinkedIn Ads', 'Funnels B2B', 'Automatización CRM'],
    stats: [
      { label: 'Tasa de Respuesta', value: '28%' },
      { label: 'ACV Promedio', value: '35.000€/año' },
      { label: 'Cierre de Demos', value: '38%' },
    ],
    quote:
      'El nivel de precisión y rigor técnico superó a cualquier agencia con la que hayamos colaborado anteriormente.',
    author: 'Javier Navarro',
    role: 'VP of Sales',
    gradient: 'from-rose-500/20 via-coral/10 to-transparent',
  },
];

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  onOpenProject,
}) => {
  const [filter, setFilter] = useState<'all' | 'ecommerce' | 'startups' | 'premium'>('all');
  const [activeModalCase, setActiveModalCase] = useState<CaseStudy | null>(null);

  const filteredCases =
    filter === 'all'
      ? caseStudies
      : caseStudies.filter((c) => c.category === filter);

  return (
    <section id="trabajo" className="relative py-24 px-6 md:px-12 bg-black border-t border-white/10 text-white">
      {/* Glow elements */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-coral/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center space-x-2 text-xs font-mono text-coral uppercase tracking-[0.25em] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>CASOS DE ÉXITO // IMPACTO COMPROBADO</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight uppercase">
              Marcas que Hemos <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-coral to-orange-400">
                Llevado al Siguiente Nivel
              </span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'Todos' },
              { id: 'ecommerce', label: 'Ecommerce & Moda' },
              { id: 'startups', label: 'Startups & B2B' },
              { id: 'premium', label: 'Servicios Premium' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as typeof filter)}
                className={`px-4 py-2 rounded-full text-xs font-mono transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-coral text-black font-semibold shadow-md shadow-coral/20'
                    : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCases.map((study, index) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              onClick={() => setActiveModalCase(study)}
              className="relative p-7 rounded-[2.5rem] bg-[#0c0c0c] border border-white/10 hover:border-coral/50 transition-all duration-300 flex flex-col justify-between group cursor-pointer overflow-hidden backdrop-blur-sm"
            >
              {/* Corner ambient glow */}
              <div
                className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br ${study.gradient} rounded-full blur-2xl pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity`}
              />

              <div className="relative z-10">
                {/* Meta row */}
                <div className="flex items-center justify-between text-xs font-mono text-white/40 mb-4 pb-3 border-b border-white/5">
                  <span className="text-coral font-medium">{study.client}</span>
                  <span>{study.city}</span>
                </div>

                {/* Big Metric Badge */}
                <div className="my-4">
                  <div className="text-5xl font-display font-extrabold text-white tracking-tight group-hover:text-coral transition-colors flex items-baseline space-x-2">
                    <span>{study.heroMetric}</span>
                    <TrendingUp className="w-5 h-5 text-coral" />
                  </div>
                  <p className="text-xs font-mono uppercase tracking-wider text-white/60 mt-1">
                    {study.heroMetricLabel}
                  </p>
                </div>

                <h3 className="text-lg font-display font-bold text-white mb-2 leading-snug">
                  {study.title}
                </h3>
                <p className="text-xs text-white/60 line-clamp-3 font-light leading-relaxed mb-6">
                  {study.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {study.tags.slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* View case link */}
              <div className="relative z-10 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-white/70 group-hover:text-coral transition-colors">
                <span>Ver Caso Completo</span>
                <div className="w-7 h-7 rounded-full bg-white/5 group-hover:bg-coral group-hover:text-black flex items-center justify-center transition-all">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <p className="text-sm font-mono text-white/50 mb-4">
            // ¿Quieres ver cómo aplicaríamos esta misma metodología a tu negocio?
          </p>
          <button
            onClick={onOpenProject}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-coral to-[#ff3b0f] hover:from-[#ff6d4d] hover:to-coral font-semibold text-sm shadow-xl shadow-coral/20 active:scale-95 transition-all text-white cursor-pointer"
          >
            Configurar Caso para Mi Marca
          </button>
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {activeModalCase && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModalCase(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-[#090909] border border-white/10 rounded-[2.5rem] p-6 md:p-10 max-h-[90vh] overflow-y-auto shadow-2xl z-10 text-left"
            >
              <button
                onClick={() => setActiveModalCase(null)}
                className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center space-x-2 text-xs font-mono text-coral uppercase tracking-widest mb-2">
                <span>CASO DE ÉXITO // {activeModalCase.client}</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-display font-extrabold text-white mb-2">
                {activeModalCase.title}
              </h3>
              <p className="text-xs font-mono text-white/40 mb-6">
                Ubicación: {activeModalCase.city} • Periodo: {activeModalCase.year}
              </p>

              {/* Stat Highlight Cards */}
              <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-white/5 border border-white/5 mb-6">
                {activeModalCase.stats.map((s, i) => (
                  <div key={i} className="text-center">
                    <span className="block text-xl md:text-2xl font-display font-black text-coral">
                      {s.value}
                    </span>
                    <span className="text-[10px] font-mono text-white/60 uppercase">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 text-xs md:text-sm text-white/70 leading-relaxed font-light mb-6">
                <p>{activeModalCase.description}</p>
              </div>

              {/* Quote */}
              <div className="p-4 rounded-2xl bg-coral/5 border border-coral/20 relative mb-6">
                <Quote className="w-5 h-5 text-coral/40 mb-2" />
                <p className="text-xs italic text-white/80 leading-relaxed">
                  "{activeModalCase.quote}"
                </p>
                <div className="mt-3 text-[11px] font-mono text-white/50">
                  <span className="font-semibold text-white">
                    {activeModalCase.author}
                  </span>{' '}
                  — {activeModalCase.role}
                </div>
              </div>

              {/* CTA */}
              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {activeModalCase.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-white/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => {
                    setActiveModalCase(null);
                    onOpenProject();
                  }}
                  className="px-6 py-2.5 rounded-full bg-coral text-black font-semibold text-xs font-mono hover:bg-[#ff6d4d] transition-all cursor-pointer whitespace-nowrap active:scale-95"
                >
                  Quiero Resultados Similares
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
