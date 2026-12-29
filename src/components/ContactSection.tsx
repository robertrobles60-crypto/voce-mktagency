import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Sparkles,
  Instagram,
  Facebook,
  Youtube,
  ExternalLink,
} from 'lucide-react';

interface ContactSectionProps {
  onOpenProject?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'strategic-branding',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.email.includes('@')) {
      setErrorMessage('Por favor introduce tu nombre y un email válido.');
      return;
    }
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      service: 'strategic-branding',
      message: '',
    });
  };

  return (
    <section id="contacto" className="relative py-24 px-6 md:px-12 bg-black border-t border-white/10 text-white">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[450px] bg-coral/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-xs font-mono text-coral uppercase tracking-[0.25em] mb-3 px-3 py-1 rounded-full bg-coral/10 border border-coral/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>HABLEMOS DE CRECIMIENTO // BARCELONA</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight uppercase">
            ¿Listo para Escalar <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-coral via-orange-400 to-amber-300">
              tu Marca con Vocè?
            </span>
          </h2>
          <p className="mt-4 text-sm md:text-base text-white/60 leading-relaxed font-light">
            Elige el canal que prefieras: escríbenos por WhatsApp para respuesta inmediata,
            llámanos a nuestro estudio en Barcelona o completa el formulario para una propuesta detallada.
          </p>
        </div>

        {/* 3 Quick Action CTA Cards Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {/* 1. WhatsApp Direct CTA */}
          <a
            href="https://wa.me/34663806099?text=Hola%20VOC%C3%88%2C%20hablemos%20de%20mi%20proyecto."
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-3xl bg-emerald-500/10 border border-emerald-500/30 hover:border-emerald-500/80 hover:bg-emerald-500/20 transition-all flex items-center justify-between group cursor-pointer"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-6 h-6 fill-emerald-500/20" />
              </div>
              <div className="text-left">
                <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase block">
                  WHATSAPP DIRECTO
                </span>
                <h4 className="font-display font-bold text-base text-white">
                  Hablemos de tu proyecto
                </h4>
                <p className="text-xs text-white/60 font-mono">
                  +34 663 806 099
                </p>
              </div>
            </div>
            <span className="text-xs font-mono text-emerald-400 group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>

          {/* 2. Direct Phone Call CTA */}
          <a
            href="tel:+34663806099"
            className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-coral/60 hover:bg-white/10 transition-all flex items-center justify-between group cursor-pointer"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-coral/10 text-coral flex items-center justify-center border border-coral/20 group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6" />
              </div>
              <div className="text-left">
                <span className="text-[10px] font-mono tracking-widest text-coral uppercase block">
                  LLAMADA DIRECTA
                </span>
                <h4 className="font-display font-bold text-base text-white">
                  +34 663 806 099
                </h4>
                <p className="text-xs text-white/60">
                  L a V • 09:00 a 19:00 CET
                </p>
              </div>
            </div>
            <span className="text-xs font-mono text-coral group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>

          {/* 3. Direct Email CTA */}
          <a
            href="mailto:vocemarketingagency@gmail.com"
            className="p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-white/30 hover:bg-white/10 transition-all flex items-center justify-between group cursor-pointer"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-white flex items-center justify-center border border-white/15 group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <div className="text-left">
                <span className="text-[10px] font-mono tracking-widest text-white/50 uppercase block">
                  CORREO OFICIAL
                </span>
                <h4 className="font-display font-bold text-sm sm:text-base text-white break-all">
                  vocemarketingagency@gmail.com
                </h4>
                <p className="text-xs text-white/60">
                  Propuestas &amp; Briefings
                </p>
              </div>
            </div>
            <span className="text-xs font-mono text-white/70 group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
        </div>

        {/* Form and Atelier Information Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Form (7 cols) */}
          <div className="lg:col-span-7 p-8 md:p-10 rounded-[2.5rem] bg-[#090909] border border-white/10 shadow-2xl relative">
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/10">
              <div>
                <h3 className="text-2xl font-display font-bold text-white uppercase">
                  Solicita tu propuesta
                </h3>
                <p className="text-xs text-white/50 mt-1">
                  Analizamos tu negocio y te respondemos con una estrategia personalizada.
                </p>
              </div>
              <span className="text-[10px] font-mono text-coral px-3 py-1 rounded-full bg-coral/10 border border-coral/20 uppercase">
                TIEMPO: ~2 MIN
              </span>
            </div>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {errorMessage && (
                    <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono">
                      {errorMessage}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-white/70 mb-1.5">
                        Tu Nombre *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Ej. Paula Serra"
                        className="w-full py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/30 focus:border-coral focus:ring-1 focus:ring-coral outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase text-white/70 mb-1.5">
                        Email Corporativo *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="paula@tuempresa.com"
                        className="w-full py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/30 focus:border-coral focus:ring-1 focus:ring-coral outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono uppercase text-white/70 mb-1.5">
                        Teléfono / WhatsApp
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+34 600 000 000"
                        className="w-full py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/30 focus:border-coral focus:ring-1 focus:ring-coral outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase text-white/70 mb-1.5">
                        Nombre de la Marca / Web
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Ej. Acme Brands / acme.com"
                        className="w-full py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/30 focus:border-coral focus:ring-1 focus:ring-coral outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-white/70 mb-1.5">
                      Servicio Principal de Interés
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#141414] border border-white/10 text-sm text-white focus:border-coral focus:ring-1 focus:ring-coral outline-none transition-all cursor-pointer"
                    >
                      <option value="strategic-branding">01. Strategic Branding</option>
                      <option value="premium-web-design">02. Premium Web Design</option>
                      <option value="digital-marketing">03. Digital Marketing</option>
                      <option value="ai-automation">04. AI &amp; Automation</option>
                      <option value="all">Ecosistema Integral</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-white/70 mb-1.5">
                      Cuéntanos sobre tu objetivo actual
                    </label>
                    <textarea
                      rows={3}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="¿Qué reto tienes actualmente? ¿Facturación objetivo, reducción de costes, lanzamiento...?"
                      className="w-full py-2.5 px-4 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/30 focus:border-coral focus:ring-1 focus:ring-coral outline-none transition-all resize-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <p className="text-[11px] font-mono text-white/40">
                      🔒 Confidencialidad total bajo RGPD.
                    </p>
                    <button
                      type="submit"
                      className="px-7 py-3 rounded-full bg-gradient-to-r from-coral to-[#ff3b0f] hover:from-[#ff6d4d] hover:to-coral font-display font-bold text-xs md:text-sm uppercase tracking-wider shadow-lg shadow-coral/20 active:scale-95 transition-all text-white flex items-center space-x-2 cursor-pointer"
                    >
                      <span>Solicita tu propuesta</span>
                      <Send className="w-4 h-4 fill-white" />
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 animate-bounce">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-display font-bold text-white">
                    ¡Propuesta Solicitada con Éxito!
                  </h4>
                  <p className="text-xs md:text-sm text-white/70 max-w-md mx-auto leading-relaxed font-light">
                    Gracias <span className="text-white font-semibold">{formData.name}</span>.
                    Nuestro director de estrategia en Barcelona revisará tu caso y te responderá
                    con un diagnóstico inicial en menos de 2 horas laborables.
                  </p>
                  <div className="pt-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-mono text-xs transition-colors cursor-pointer"
                    >
                      Enviar otra consulta
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Atelier details & Socials (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Atelier Card */}
            <div className="p-8 rounded-[2.5rem] bg-[#0c0c0c] border border-white/10 space-y-6">
              <div className="flex items-center space-x-3">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Calle+de+la+Energia+5,+Sants-Montjuic,+08038,+Barcelona"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Ver en Google Maps"
                  className="w-10 h-10 rounded-2xl bg-coral/10 border border-coral/30 hover:border-coral hover:bg-coral/20 flex items-center justify-center text-coral transition-colors shrink-0"
                >
                  <MapPin className="w-5 h-5" />
                </a>
                <div>
                  <h4 className="font-display font-bold text-lg text-white">
                    Vocè Atelier Barcelona
                  </h4>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Calle+de+la+Energia+5,+Sants-Montjuic,+08038,+Barcelona"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-white/60 hover:text-coral transition-colors"
                  >
                    Calle de la Energía 5, Sants-Montjuïc, 08038, Barcelona
                  </a>
                </div>
              </div>

              <div className="space-y-3 text-xs text-white/70 font-light border-t border-b border-white/5 py-4">
                <div className="flex items-center space-x-2.5">
                  <Clock className="w-4 h-4 text-coral shrink-0" />
                  <span>Lunes a Viernes: 09:00 - 19:00 CET</span>
                </div>
                <div className="flex items-center space-x-2.5">
                  <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <a
                    href="https://wa.me/34663806099"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-400 transition-colors font-mono"
                  >
                    WhatsApp: +34 663 806 099
                  </a>
                </div>
                <div className="flex items-center space-x-2.5">
                  <Phone className="w-4 h-4 text-coral shrink-0" />
                  <a href="tel:+34663806099" className="hover:text-coral transition-colors font-mono">
                    +34 663 806 099
                  </a>
                </div>
                <div className="flex items-center space-x-2.5">
                  <Mail className="w-4 h-4 text-coral shrink-0" />
                  <a href="mailto:vocemarketingagency@gmail.com" className="hover:text-coral transition-colors font-mono break-all">
                    vocemarketingagency@gmail.com
                  </a>
                </div>
              </div>

              {/* Geo coordinates badge */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Calle+de+la+Energia+5,+Sants-Montjuic,+08038,+Barcelona"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl bg-white/5 border border-white/5 hover:border-coral/40 flex items-center justify-between text-[11px] font-mono text-white/50 hover:text-white transition-colors"
              >
                <span>LAT: 41.3563° N</span>
                <span className="text-coral">•</span>
                <span>LNG: 2.1386° E</span>
              </a>
            </div>

            {/* Social Media Channels Card */}
            <div className="p-8 rounded-[2.5rem] bg-[#0c0c0c] border border-white/10 space-y-4">
              <span className="text-[10px] font-mono tracking-widest text-coral uppercase block">
                // SÍGUENOS EN REDES SOCIALES
              </span>
              <h4 className="font-display font-bold text-base text-white">
                Comunidad &amp; Casos en Directo
              </h4>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <a
                  href="https://www.instagram.com/vocedigitalgrowthagency?fqnt=ZTJlc3hiOWlmcW9w"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-coral/50 hover:bg-white/10 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-2 text-xs font-mono text-white">
                    <Instagram className="w-4 h-4 text-pink-500" />
                    <span>Instagram</span>
                  </div>
                  <ExternalLink className="w-3 h-3 text-white/40 group-hover:text-coral transition-colors" />
                </a>

                <a
                  href="https://www.facebook.com/share/1Fpu3cwMc9/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-coral/50 hover:bg-white/10 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-2 text-xs font-mono text-white">
                    <Facebook className="w-4 h-4 text-blue-500" />
                    <span>Facebook</span>
                  </div>
                  <ExternalLink className="w-3 h-3 text-white/40 group-hover:text-coral transition-colors" />
                </a>

                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-coral/50 hover:bg-white/10 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-2 text-xs font-mono text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="w-4 h-4 text-white shrink-0"
                      aria-hidden="true"
                    >
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                    <span>TikTok</span>
                  </div>
                  <ExternalLink className="w-3 h-3 text-white/40 group-hover:text-coral transition-colors" />
                </a>

                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-coral/50 hover:bg-white/10 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center space-x-2 text-xs font-mono text-white">
                    <Youtube className="w-4 h-4 text-red-500" />
                    <span>YouTube</span>
                  </div>
                  <ExternalLink className="w-3 h-3 text-white/40 group-hover:text-coral transition-colors" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-white/40">
          <p>© 2026 VOCÈ — Agencia Boutique de Marketing &amp; Crecimiento Digital · Barcelona · Global Reach.</p>
          <div className="flex items-center space-x-6">
            <span>Aviso Legal</span>
            <span>Política de Privacidad</span>
            <span>RGPD Compliant</span>
          </div>
        </div>
      </div>
    </section>
  );
};
