import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ToolCard from './ToolCard';
import { portfolioData } from '../../data/portfolioData.js';
import { useTranslation } from 'react-i18next';

const ToolsSection = () => {
  const { t } = useTranslation();
  const { tools } = portfolioData;
  const [isPaused, setIsPaused] = useState(false);
  const duplicatedTools = [...tools, ...tools];

  const featuredIndices = [2, 6, 10, 14]; // Every 4th card pops

  return (
    <section id="tools" className="py-20 bg-white/50 dark:bg-black/20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent mb-4"
          >
            {t('tools.title')}
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full mx-auto" />
          <p className="text-gray-500 dark:text-slate-400 text-lg mt-4">
            {t('tools.hover')}
          </p>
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
                duration: 20,
                repeat: Infinity,
                ease: 'linear'
              }
            }}
            onHoverStart={() => setIsPaused(true)}
            onHoverEnd={() => setIsPaused(false)}
          >
            {duplicatedTools.map((tool, index) => (
              <div 
                key={index} 
                className={`flex-shrink-0 w-80 md:w-96 ${featuredIndices.includes(index % tools.length) ? 'pop-active' : ''}`}
              >
                <ToolCard tool={tool} />
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ToolsSection;

