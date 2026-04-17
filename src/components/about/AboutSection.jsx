import React from 'react';
import { motion } from 'framer-motion';
import AboutTimeline from './AboutTimeline';
import { useTranslation } from 'react-i18next';
import { portfolioData } from '../../data/portfolioData.js';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

const photoVariants = {
  hidden: { opacity: 0, scale: 0.5, y: 100 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1], type: 'spring', bounce: 0.3 }
  }
};

const AboutSection = () => {
  const { t } = useTranslation();
  const { stats } = portfolioData.about;

  return (
    <section id="about" className="py-20 relative bg-[url('/images/back9.jpg')] bg-cover bg-center bg-fixed overflow-hidden min-h-screen">
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/60 to-emerald-900/50" />
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div 
            className="bg-white/95 dark:bg-black/95 backdrop-blur-2xl rounded-3xl py-16 lg:py-24 shadow-2xl border border-white/30"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div className="text-center mb-20" variants={itemVariants}>
              <motion.h2 
                className="text-5xl md:text-7xl lg:text-[5rem] font-black bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-6 drop-shadow-2xl"
              >
                About Me
              </motion.h2>
              <div className="w-32 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full mx-auto shadow-lg" />
            </motion.div>
            
            <motion.div className="grid lg:grid-cols-2 gap-16 items-center" variants={itemVariants}>
              <div>
                <motion.p 
                  className="text-xl lg:text-2xl leading-relaxed mb-12 font-light text-gray-800 dark:text-slate-200 max-w-2xl font-serif tracking-wide"
                  variants={itemVariants}
                >
                  {t('about.bio')}
                </motion.p>
                <AboutTimeline />
              </div>
              
              <motion.div 
                className="order-first lg:order-last flex justify-center"
                variants={photoVariants}
              >
                <motion.div className="relative group">
                  <img 
                    src="/images/profile-resized.jpg" 
                    alt="Azigard Chaula" 
                    className="w-full max-w-lg rounded-3xl shadow-2xl ring-4 ring-emerald-200/50 dark:ring-emerald-500/30 hover:ring-emerald-300/70 transition-all duration-500 group-hover:scale-105"
                  />
                  <div className="absolute -inset-2 bg-gradient-to-r from-emerald-400/20 to-blue-400/20 rounded-3xl blur-xl group-hover:opacity-100 opacity-0 transition-all duration-500" />
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

