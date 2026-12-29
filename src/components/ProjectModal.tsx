import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, CheckCircle, Check, X } from 'lucide-react';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ServiceOption {
  id: string;
  title: string;
  description: string;
}

const serviceOptions: ServiceOption[] = [
  {
    id: 'strategic-branding',
    title: '01. Strategic Branding',
    description: 'Identidad, posicionamiento y diferenciación de marcas',
  },
  {
    id: 'premium-web-design',
    title: '02. Premium Web Design',
    description: 'Páginas web enfocadas en experiencia, conversión y ventas',
  },
  {
    id: 'digital-marketing',
    title: '03. Digital Marketing',
    description: 'Contenido, redes sociales, publicidad digital y captación',
  },
  {
    id: 'ai-automation',
    title: '04. AI & Automation',
    description: 'IA, automatización y soluciones digitales para tu negocio',
  },
];

export const ProjectModal: React.FC<ProjectModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [selectedServices, setSelectedServices] = useState<string[]>(['strategic-branding']);
  const [name, setName] = useState<string>('');
  const [company, setCompany] = useState<string>('');
  const [requirements, setRequirements] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    setSelectedServices(['strategic-branding']);
    setName('');
    setCompany('');
    setRequirements('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedServices.length === 0 || !name.trim()) return;
    setIsSuccess(true);
  };

  const selectedServiceLabels = serviceOptions
    .filter((s) => selectedServices.includes(s.id))
    .map((s) => s.title)
    .join(', ');

  const isSubmitDisabled = selectedServices.length === 0 || !name.trim();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/90 backdrop-blur-md cursor-pointer"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-2xl bg-[#090909] border border-white/10 rounded-[2.5rem] p-6 md:p-10 max-h-[90vh] overflow-y-auto shadow-2xl z-10 custom-scrollbar text-left"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Cerrar modal"
            >
              <X className="w-4 h-4" />
            </button>

            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Header */}
                <div>
                  <div className="flex items-center space-x-2 text-xs font-mono text-coral uppercase tracking-widest mb-1.5">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    <span>VOCÈ · Barcelona · Global Reach</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-display font-extrabold text-white tracking-tight uppercase">
                    Solicita tu propuesta
                  </h3>
                  <p className="text-sm text-white/60 mt-1">
                    Estrategia, creatividad y tecnología a medida para impulsar tu crecimiento digital.
                  </p>
                </div>

                {/* Services selection */}
                <div>
                  <label className="block text-xs font-mono uppercase text-white/70 tracking-wider mb-2.5">
                    ¿Qué servicio(s) necesitas? *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {serviceOptions.map((opt) => {
                      const isSelected = selectedServices.includes(opt.id);
                      return (
                        <div
                          key={opt.id}
                          onClick={() => toggleService(opt.id)}
                          className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-start justify-between ${
                            isSelected
                              ? 'bg-coral/10 border-coral text-white'
                              : 'bg-white/5 border-white/10 text-white/80 hover:border-white/20 hover:bg-white/[0.07]'
                          }`}
                        >
                          <div>
                            <h4 className="font-semibold text-sm">{opt.title}</h4>
                            <p className="text-xs text-white/50 mt-0.5">
                              {opt.description}
                            </p>
                          </div>
                          <div
                            className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ml-2 mt-0.5 transition-colors ${
                              isSelected
                                ? 'bg-coral border-coral text-black'
                                : 'border-white/20'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Inputs: Name & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-white/70 tracking-wider mb-1.5">
                      Tu Nombre *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ej. Carlos Méndez"
                      className="w-full py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/30 focus:border-coral focus:ring-1 focus:ring-coral outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-white/70 tracking-wider mb-1.5">
                      Empresa / Marca
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Ej. Vocè Studio / misitio.com"
                      className="w-full py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/30 focus:border-coral focus:ring-1 focus:ring-coral outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Textarea requirements */}
                <div>
                  <label className="block text-xs font-mono uppercase text-white/70 tracking-wider mb-1.5">
                    Breve descripción de tus objetivos
                  </label>
                  <textarea
                    rows={3}
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    placeholder="Cuéntanos sobre tu producto, plazos, canales actuales..."
                    className="w-full py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/30 focus:border-coral focus:ring-1 focus:ring-coral outline-none transition-all resize-none"
                  />
                </div>

                {/* Footer Buttons */}
                <div className="flex items-center justify-end space-x-3 pt-3 border-t border-white/10">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 rounded-full text-xs font-mono text-white/60 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitDisabled}
                    className="px-6 py-2.5 rounded-full bg-gradient-to-r from-coral to-[#ff3b0f] hover:from-[#ff6d4d] hover:to-coral font-display font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-coral/20 active:scale-95 transition-all text-white cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Impulsa tu marca
                  </button>
                </div>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-8 text-center space-y-4"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 animate-bounce">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-display font-bold text-white">
                  ¡Proyecto Configurado con Éxito!
                </h3>
                <p className="text-sm text-white/70 max-w-lg mx-auto leading-relaxed">
                  ¡Muchas gracias por elegir a Vocè, <span className="text-white font-semibold">{name}</span>!
                  Nuestro director de estrategia en Barcelona revisará tu selección para{' '}
                  <span className="text-coral font-mono">{selectedServiceLabels || 'los servicios seleccionados'}</span>{' '}
                  y te contactará con una propuesta de crecimiento detallada.
                </p>
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="px-6 py-2.5 rounded-full bg-white text-black font-semibold text-sm hover:bg-white/90 active:scale-95 transition-all cursor-pointer shadow-lg"
                  >
                    Excelente, Cerrar Ventana
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
