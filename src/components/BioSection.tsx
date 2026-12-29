import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User } from 'lucide-react';

const bioParagraphs = [
  'Nacido y criado en Perú, visionario por convicción y estratega digital por evolución, Robert Robles ha construido una trayectoria marcada por el trabajo, la creatividad y la perseverancia. Su historia profesional no solo refleja preparación académica y experiencia internacional, sino también la capacidad de reinventarse y liderar en un entorno digital cada vez más competitivo.',
  'Formado como comunicador social en la Universidad Privada Antenor Orrego, Trujillo, Perú, Robert al acabar su carrera universitaria se mudó a Nueva York, Estados Unidos, ahí inició su camino como comunicador social en el mundo del periodismo y el marketing, trabajó en el área de retail, hospitality, marketing y medios periodísticos desarrollando experiencia en una de las capitales mediáticas más exigentes del mundo. Allí fortaleció habilidades fundamentales como la comunicación estratégica, el análisis de audiencias y la capacidad de transmitir mensajes con impacto y autenticidad.',
  'Posteriormente, regresó a Trujillo, Perú y amplió su perfil profesional en las áreas de Marketing e Idiomas, fue docente universitario por más de 10 años consolidando una visión global de la comunicación, los idiomas y los negocios. Esta combinación entre pensamiento estratégico, sensibilidad cultural y dominio comunicacional se convirtió en la base de su enfoque empresarial.',
  'Hoy, radicado en Barcelona, España, Robert Robles lidera VOCÈ, una agencia de marketing digital orientada a resultados, innovación y posicionamiento de marcas en entornos digitales de alto rendimiento. Su preparación continúa elevándose al graduarse con una Maestría en Marketing Digital y Dirección de E-commerce en la Universidad de Barcelona, formación que respalda una metodología moderna, analítica y enfocada en el crecimiento sostenible de empresas y emprendedores.',
  'Detrás de cada proyecto que lidera existe una filosofía clara: trabajar con profesionalismo, pasión, honestidad y responsabilidad, entendiendo que el verdadero éxito se construye con dedicación constante, enfoque estratégico y compromiso real con cada cliente.',
  'Actualmente está cursando otra Maestría en Inteligencia Artificial en Edibs Business School / Universidad de UTAMED, Málaga, España.',
  'La creatividad es uno de sus mayores diferenciales, pero es su perseverancia la que define su trayectoria. Robert Robles representa a una nueva generación de líderes digitales: profesionales capaces de transformar ideas en marcas sólidas, conectar negocios con personas y convertir desafíos en oportunidades de crecimiento.',
  'Con una visión internacional y raíces firmes en sus valores, continúa construyendo un legado basado en el trabajo, la innovación y la pasión por comunicar con propósito.',
];

export const BioSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="bio"
      className="relative py-24 px-6 md:px-12 bg-black border-t border-white/10 text-white overflow-x-clip"
    >
      {/* Subtle atmospheric coral glow matching site aesthetic */}
      <div className="absolute top-1/3 left-0 w-[460px] h-[460px] bg-coral/8 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Biography Text */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-3 pb-4 border-b border-white/10">
              <p className="text-xs font-mono tracking-[0.2em] text-white/55">
                Bio <span aria-hidden="true" className="mx-1.5 text-coral">·</span> Fundador y Director Estratégico <span aria-hidden="true" className="mx-1.5 text-coral">·</span> VOCÈ
              </p>
              <h2
                className="text-4xl sm:text-5xl font-display font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-coral via-orange-400 to-amber-300"
                style={{ textWrap: 'balance' }}
              >
                Robert Robles
              </h2>
            </div>

            <div className="space-y-4 max-w-[68ch]">
              {bioParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[15px] leading-[1.7] text-white/85 font-normal tracking-[0.005em]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-white/50">
              <span>Perú</span>
              <span aria-hidden="true" className="text-coral">/</span>
              <span>Nueva York</span>
              <span aria-hidden="true" className="text-coral">/</span>
              <span>Barcelona</span>
            </div>
          </motion.div>

          {/* Right Column: Portrait Photo */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-24"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#0d1012] shadow-2xl">
              {!imgError ? (
                <img
                  src="/assets/aistudio/profile_pic_de485b84.png"
                  alt="Robert Robles — Fundador y Director Estratégico de VOCÈ en Barcelona"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-auto aspect-[2/3] object-cover object-top block"
                />
              ) : (
                <div className="w-full aspect-[2/3] bg-gradient-to-br from-white/[0.04] to-black flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-coral mb-4">
                    <User className="w-8 h-8" />
                  </div>
                  <p className="font-display font-bold text-lg text-white">Robert Robles</p>
                  <p className="text-xs font-mono text-white/50 mt-1">VOCÈ · Barcelona</p>
                </div>
              )}

              {/* Subtle bottom scrim so portrait integrates smoothly into the dark canvas */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-white/55 px-1">
              <span className="font-display font-semibold text-white/85">Robert Robles</span>
              <span className="font-mono">Barcelona, España</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
