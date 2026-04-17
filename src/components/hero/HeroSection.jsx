import React from 'react';
import HeroBadge from './HeroBadge';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const HeroSection = () => {
  const { t } = useTranslation();

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    projectsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative bg-[url('/images/back8.jpg')] bg-cover bg-center bg-fixed">
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/60 z-0" />
      <div className="text-white relative z-10 text-center w-full px-4">
        <HeroBadge />
        <motion.h1 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"
        >
          Chaula, Azigard Raphael
        </motion.h1>
        <p className="text-xl md:text-2xl lg:text-3xl mb-8 max-w-2xl mx-auto">
          {t('hero.title')}
        </p>
        <p className="text-lg mb-12 max-w-3xl mx-auto">
          {t('hero.subtitle')}
        </p>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 font-bold rounded-xl shadow-lg hover:shadow-emerald-500/50 inline-flex items-center gap-2"
          onClick={scrollToProjects}
        >
          {t('hero.cta')} <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </section>
  );
};

export default HeroSection;

