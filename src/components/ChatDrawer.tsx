import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Compass,
  Sparkles,
  X,
  Send,
  Laptop,
  User,
} from 'lucide-react';

interface ChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

const suggestedQuestions = [
  '¿Qué servicios ofrece Vocè en Barcelona?',
  '¿Dónde está ubicada su sede?',
  '¿Cómo contactar por WhatsApp o teléfono?',
  '¿Cómo solicitar una auditoría gratuita?',
];

export const ChatDrawer: React.FC<ChatDrawerProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'initial',
      sender: 'bot',
      text: '¡Hola! Soy el Asistente Digital de Vocè en Barcelona. ¿En qué podemos ayudarte hoy a escalar tu marca o negocio digital?',
      time: 'Justo ahora',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const getBotResponse = (input: string): string => {
    const lower = input.toLowerCase();
    if (
      lower.includes('servicio') ||
      lower.includes('hacen') ||
      lower.includes('ofrecen') ||
      lower.includes('especialidad')
    ) {
      return 'En VOCÈ nos especializamos en 4 pilares: 01. Strategic Branding, 02. Premium Web Design, 03. Digital Marketing y 04. AI & Automation. Todo diseñado para impulsar visibilidad, ventas y crecimiento real.';
    }
    if (
      lower.includes('donde') ||
      lower.includes('ubicacion') ||
      lower.includes('sede') ||
      lower.includes('oficina') ||
      lower.includes('barcelona')
    ) {
      return 'Nuestro atelier boutique está ubicado en Calle de la Energía 5, Sants-Montjuïc, 08038, Barcelona. Puedes pulsar el icono del mapa en la cabecera para abrir Google Maps o visitarnos previa cita.';
    }
    if (
      lower.includes('whatsapp') ||
      lower.includes('telefono') ||
      lower.includes('contacto') ||
      lower.includes('llamar')
    ) {
      return 'Puedes contactarnos directamente por WhatsApp o teléfono al +34 663 806 099 (enlace "Hablemos de tu proyecto") o escribirnos a vocemarketingagency@gmail.com.';
    }
    if (
      lower.includes('tiempo') ||
      lower.includes('plazo') ||
      lower.includes('duracion')
    ) {
      return 'Los sprints de diseño y estrategia toman entre 2 y 4 semanas. Las campañas de marketing y automatización se operan de forma continua con métricas claras y seguimiento cercano.';
    }
    if (
      lower.includes('presupuesto') ||
      lower.includes('precio') ||
      lower.includes('coste') ||
      lower.includes('tarifa') ||
      lower.includes('auditoria') ||
      lower.includes('propuesta')
    ) {
      return "Para recibir una propuesta a medida, pulsa 'Impulsa tu marca' en la portada o completa el formulario 'Solicita tu propuesta'. Te responderemos en menos de 2 horas laborables.";
    }
    return "¡Excelente consulta! En VOCÈ creamos estrategias con propósito y visión de crecimiento. Pulsa 'Impulsa tu marca' o escríbenos por WhatsApp para que hablemos de tu proyecto.";
  };

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userTime = new Intl.DateTimeFormat('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      time: userTime,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const botReply = getBotResponse(trimmed);
      const botTime = new Intl.DateTimeFormat('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      }).format(new Date());

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botReply,
        time: botTime,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 900);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(inputValue);
  };

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 26, stiffness: 220 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#080808] border-l border-white/10 z-50 flex flex-col justify-between shadow-2xl text-left"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/10 flex items-center justify-between bg-black/60 backdrop-blur-md">
              <div className="flex items-center space-x-3">
                <div className="relative w-9 h-9 rounded-full bg-coral/15 border border-coral/30 flex items-center justify-center text-coral">
                  <Compass className="w-5 h-5 animate-spin-slow" />
                  <span className="absolute top-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-black animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <h3 className="font-display font-bold text-sm text-white">
                      Asistente Digital Vocè
                    </h3>
                    <Sparkles className="w-3.5 h-3.5 text-coral" />
                  </div>
                  <p className="text-[10px] font-mono tracking-wider text-emerald-400">
                    BARCELONA BOT // ONLINE
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Cerrar Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${
                    m.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`flex items-center space-x-1.5 text-[10px] font-mono text-white/40 mb-1 px-1 ${
                      m.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}
                  >
                    {m.sender === 'user' ? (
                      <>
                        <User className="w-3 h-3 text-coral" />
                        <span>Tú • {m.time}</span>
                      </>
                    ) : (
                      <>
                        <Laptop className="w-3 h-3 text-coral" />
                        <span>Vocè Bot • {m.time}</span>
                      </>
                    )}
                  </div>

                  <div
                    className={`max-w-[85%] p-3.5 text-xs sm:text-sm leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-coral rounded-2xl rounded-tr-none text-white font-medium shadow-md shadow-coral/10'
                        : 'bg-white/[0.04] rounded-2xl rounded-tl-none border border-white/5 text-white/90'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex flex-col items-start space-y-1">
                  <div className="flex items-center space-x-1.5 text-[10px] font-mono text-white/40 px-1">
                    <Laptop className="w-3 h-3 text-coral" />
                    <span>Vocè Bot está redactando...</span>
                  </div>
                  <div className="p-3.5 bg-white/[0.04] rounded-2xl rounded-tl-none border border-white/5 flex items-center space-x-1.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-coral animate-bounce"
                      style={{ animationDelay: '0ms' }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-coral animate-bounce"
                      style={{ animationDelay: '150ms' }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-coral animate-bounce"
                      style={{ animationDelay: '300ms' }}
                    />
                  </div>
                </div>
              )}

              {/* Suggested Questions */}
              {messages.length < 3 && !isTyping && (
                <div className="pt-2 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 block">
                    Preguntas Frecuentes:
                  </span>
                  <div className="flex flex-col space-y-1.5">
                    {suggestedQuestions.map((q, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSend(q)}
                        className="text-left text-xs p-2.5 rounded-xl bg-white/5 border border-white/5 hover:border-coral/40 hover:bg-white/10 text-white/70 hover:text-white transition-all cursor-pointer font-sans"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Row */}
            <div className="p-4 border-t border-white/10 bg-black/60 backdrop-blur-md">
              <form onSubmit={handleSubmit} className="relative flex items-center">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Escribe tu consulta..."
                  className="w-full py-3 pl-4 pr-12 rounded-full bg-white/5 border border-white/10 text-xs text-white placeholder-white/30 focus:border-coral focus:ring-1 focus:ring-coral outline-none transition-all"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  aria-label="Enviar mensaje"
                  className="absolute right-1.5 w-8 h-8 rounded-full bg-coral hover:bg-[#ff6d4d] text-black flex items-center justify-center transition-all cursor-pointer shadow-md shadow-coral/20 active:scale-90 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <Send className="w-3.5 h-3.5 fill-black" />
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
