import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronRight,
  Sparkles,
  X,
  Mail,
  Lock,
  Send,
  CheckCircle,
} from 'lucide-react';

const quickServices = [
  {
    num: '01',
    title: 'Strategic Branding',
    desc: 'Construcción de identidad, posicionamiento y diferenciación de marcas.',
  },
  {
    num: '02',
    title: 'Premium Web Design',
    desc: 'Diseño y desarrollo de páginas web enfocadas en experiencia, conversión y ventas.',
  },
  {
    num: '03',
    title: 'Digital Marketing',
    desc: 'Estrategias de contenido, redes sociales, publicidad digital y captación de clientes.',
  },
  {
    num: '04',
    title: 'AI & Automation',
    desc: 'Inteligencia artificial, automatización y soluciones digitales para optimizar negocios.',
  },
];

export const RightInfoBlock: React.FC = () => {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'none' | 'x' | 'mail' | 'lock'>('none');
  const [email, setEmail] = useState('');
  const [isError, setIsError] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleTabClick = (tab: 'x' | 'mail' | 'lock') => {
    if (activeTab === tab) {
      setActiveTab('none');
    } else {
      setActiveTab(tab);
      if (tab === 'x') {
        setEmail('');
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || email.length < 5) {
      setIsError(true);
      setTimeout(() => setIsError(false), 2000);
      return;
    }

    setIsSubmitted(true);
    setTimeout(() => {
      setEmail('');
    }, 1500);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setEmail('');
    setActiveTab('none');
  };

  return (
    <div className="w-full max-w-md flex flex-col space-y-4">
      {/* Secondary description */}
      <div className="space-y-2.5 text-sm text-white/75 font-light leading-relaxed">
        <p className="text-white/90 font-normal">
          <strong className="font-display font-bold tracking-wide text-white">VOCÈ</strong>{' '}
          es una agencia boutique de marketing y crecimiento digital en Barcelona.
        </p>
        <p>
          Combinamos branding, diseño web, marketing estratégico e inteligencia artificial para construir marcas sólidas, potenciar su presencia digital y generar nuevas oportunidades de negocio.
        </p>
        <p className="text-xs font-mono text-white tracking-wide">
          No hacemos marketing por hacer. Creamos estrategias con propósito y visión de crecimiento.
        </p>
      </div>

      {/* Expandable 4 core services preview */}
      <div>
        <button
          onClick={() => setIsServicesOpen(!isServicesOpen)}
          className="inline-flex items-center space-x-1.5 text-[11px] font-mono uppercase tracking-wider text-coral border-b border-coral pb-0.5 hover:text-white hover:border-white transition-colors cursor-pointer"
        >
          <span>Nuestras 4 áreas de impacto</span>
          <ChevronRight
            className={`w-3.5 h-3.5 transition-transform duration-300 ${
              isServicesOpen ? 'rotate-90' : 'rotate-0'
            }`}
          />
        </button>

        <AnimatePresence>
          {isServicesOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden mt-3 space-y-2"
            >
              {quickServices.map((item) => (
                <div
                  key={item.num}
                  className="p-3 bg-black/75 border border-white/10 rounded-xl flex items-start space-x-3 backdrop-blur-md"
                >
                  <span className="text-xs font-mono font-bold text-coral mt-0.5 shrink-0">
                    {item.num}.
                  </span>
                  <div>
                    <h4 className="text-xs font-display font-bold text-white">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-white/60 font-light mt-0.5 leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Compact Proposal Request Card */}
      <div className="relative p-5 bg-black/65 border border-white/10 rounded-[1.75rem] backdrop-blur-xl overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-32 h-32 bg-coral/15 rounded-full blur-2xl pointer-events-none" />

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="relative z-10"
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center space-x-2">
                  <h3 className="font-display font-bold text-sm uppercase tracking-wider text-white">
                    Solicita tu propuesta
                  </h3>
                  <Sparkles className="w-3.5 h-3.5 text-coral animate-pulse" />
                </div>

                <div className="flex items-center space-x-1.5">
                  <button
                    type="button"
                    onClick={() => handleTabClick('x')}
                    title="Reiniciar campo"
                    className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                      activeTab === 'x'
                        ? 'border-coral bg-coral/20 text-coral'
                        : 'border-white/10 bg-white/5 text-white/50 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <X className="w-3 h-3" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTabClick('mail')}
                    title="Email directo"
                    className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                      activeTab === 'mail'
                        ? 'border-coral bg-coral/20 text-coral'
                        : 'border-white/10 bg-white/5 text-white/50 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <Mail className="w-3 h-3" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTabClick('lock')}
                    title="Privacidad y RGPD"
                    className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                      activeTab === 'lock'
                        ? 'border-coral bg-coral/20 text-coral'
                        : 'border-white/10 bg-white/5 text-white/50 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <Lock className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <p className="text-[11px] text-white/50 mb-3">
                Déjanos tu email y diseñamos una hoja de ruta para tu marca.
              </p>

              <AnimatePresence mode="wait">
                {activeTab !== 'none' && (
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="mb-3 p-2 rounded-lg bg-white/5 border border-white/5 text-[11px] font-mono text-white/80"
                  >
                    {activeTab === 'x' &&
                      '✓ Campo reseteado. Listo para introducir tu correo.'}
                    {activeTab === 'mail' &&
                      '✉ Oficina Barcelona: vocemarketingagency@gmail.com'}
                    {activeTab === 'lock' &&
                      '🛡 RGPD garantizado. Nunca compartimos tus datos.'}
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="relative">
                <div className="relative flex items-center">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tuempresa@dominio.com"
                    className={`w-full py-2.5 pl-4 pr-12 rounded-full bg-white/5 text-sm text-white placeholder-white/30 border transition-all outline-none ${
                      isError
                        ? 'border-red-500 ring-1 ring-red-500'
                        : 'border-white/10 focus:border-coral focus:ring-1 focus:ring-coral'
                    }`}
                  />
                  <button
                    type="submit"
                    aria-label="Solicitar propuesta por email"
                    className="absolute right-1.5 w-8 h-8 rounded-full bg-coral hover:bg-[#ff6d4d] text-black flex items-center justify-center transition-all cursor-pointer shadow-md shadow-coral/20 active:scale-90"
                  >
                    <Send className="w-3.5 h-3.5 -rotate-12 fill-black" />
                  </button>
                </div>

                {isError && (
                  <p className="text-red-400 font-mono text-[11px] mt-2 animate-bounce">
                    ⚠ Por favor introduce un correo electrónico válido
                  </p>
                )}
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative z-10 text-center py-2 space-y-2"
            >
              <div className="w-11 h-11 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 animate-bounce">
                <CheckCircle className="w-5 h-5" />
              </div>
              <h4 className="font-display font-bold text-base text-white">
                ¡Solicitud recibida!
              </h4>
              <p className="text-xs text-white/70 leading-relaxed max-w-xs mx-auto">
                Nuestro equipo en Barcelona se pondrá en contacto contigo en menos de 2 horas laborables.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-mono text-coral underline hover:text-white transition-colors cursor-pointer pt-1"
              >
                Enviar otra consulta
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
