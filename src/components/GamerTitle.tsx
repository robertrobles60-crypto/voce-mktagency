import React from 'react';
import { motion } from 'motion/react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { type: 'spring' as const, damping: 18, stiffness: 100 },
  },
};

export const GamerTitle: React.FC = () => {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative w-full max-w-7xl mx-auto px-6 md:px-12 pt-4 md:pt-6 pb-2 select-none"
    >
      <div className="flex flex-col md:flex-row items-stretch justify-between relative">
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent pointer-events-none" />

        {/* Left half */}
        <motion.div variants={itemVariants} className="flex flex-col items-start">
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] text-white/45 mb-1 ml-2 uppercase flex items-center space-x-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-coral inline-block animate-pulse" />
            <span>BARCELONA · GLOBAL REACH</span>
          </span>
          <h1 className="text-[18vw] sm:text-[15vw] md:text-[16vw] lg:text-[18vw] font-display font-extrabold text-white leading-none tracking-tighter">
            VO
          </h1>
        </motion.div>

        {/* Right half */}
        <motion.div variants={itemVariants} className="flex flex-col items-start md:items-end text-left md:text-right mt-2 md:mt-0">
          <span className="text-[10px] sm:text-xs font-mono tracking-[0.18em] text-white/45 mb-1 mr-2 uppercase max-w-[260px] md:max-w-none">
            Agencia Boutique de Marketing &amp; Crecimiento Digital
          </span>
          <h1
            aria-label="CÈ"
            className="text-[18vw] sm:text-[15vw] md:text-[16vw] lg:text-[18vw] font-display font-extrabold text-white leading-none tracking-tighter"
          >
            C
            <span className="relative inline-block">
              E
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-[0.02em] left-[0.2em] w-[0.18em] h-[0.045em] bg-white rounded-[2px] rotate-[28deg]"
              />
            </span>
          </h1>
        </motion.div>
      </div>
    </motion.div>
  );
};
