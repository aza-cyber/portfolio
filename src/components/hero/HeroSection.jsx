import React from 'react';
import HeroBadge from './HeroBadge';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  const hero = {
    name: 'Azigard Chaula',
    title: 'Full Stack Developer',
    subtitle: 'I build robust web applications and mobile apps that solve real-world problems. Passionate about clean code, performance, and user experience.',
    cta: 'View My Work'
  };

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('projects');
    projectsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="text-center text-white">
        <HeroBadge />
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text">
          {hero.name}
        </h1>
        <p className="text-xl md:text-2xl lg:text-3xl mb-8 max-w-2xl mx-auto">
          {hero.title}
        </p>
        <p className="text-lg mb-12 max-w-3xl mx-auto">
          {hero.subtitle}
        </p>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white font-bold rounded-xl shadow-lg hover:shadow-emerald-500/50 inline-flex items-center gap-2"
          onClick={scrollToProjects}
        >
          {hero.cta} <ArrowRight className="w-5 h-5" />
        </motion.button>
      </div>
    </section>
  );
};

export default HeroSection;
