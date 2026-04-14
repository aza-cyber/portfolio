import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../../data/portfolioData.js';
import SkillCard from './SkillCard';

const SkillsSection = () => {
  const { skills } = portfolioData;
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate for infinite loop
  const duplicatedSkills = [...skills, ...skills];

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPaused) {
        window.scrollTo({
          top: document.getElementById('skills')?.offsetTop || 0,
          behavior: 'smooth'
        });
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <section id="skills" className="py-20 bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent mb-4">
            Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full mx-auto" />
        </div>
        <motion.div 
          className="overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.div 
            className="flex gap-6"
            animate={{ 
              x: isPaused ? 0 : ['0%', '-50%'],
              transition: {
                duration: 30,
                repeat: Infinity,
                ease: 'linear'
              }
            }}
            onHoverStart={() => setIsPaused(true)}
            onHoverEnd={() => setIsPaused(false)}
          >
            {duplicatedSkills.map((skill, index) => (
              <div key={index} className="flex-shrink-0 w-80 md:w-96">
                <SkillCard skill={skill} />
              </div>
            ))}
          </motion.div>
        </motion.div>
        <div className="text-center mt-12">
          <motion.p 
            className="text-slate-400 text-lg"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            Hover to pause • Cycles automatically
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
