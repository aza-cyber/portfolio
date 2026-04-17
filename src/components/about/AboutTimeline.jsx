import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { portfolioData } from '../../data/portfolioData.js';

const AboutTimeline = () => {
  const { t } = useTranslation();
  const { stats } = portfolioData.about;
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1.2]);

  return (
    <motion.div 
      className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24 py-12"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      style={{ scale }}
    >
      <div className="lg:w-1/2">
        <motion.svg
          className="w-full h-64 lg:h-96"
          viewBox="0 0 400 300"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: 'easeInOut' }}
        >
          <motion.path
            d="M 50 50 Q 150 100 250 50 Q 350 100 380 150 L 380 250 L 20 250 L 20 50 Z"
            stroke="url(#gradient)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </motion.svg>
      </div>
      
      <div className="lg:w-1/2 space-y-8">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className="group"
            initial={{ x: 100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
          >
            <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-slate-800/50 dark:to-slate-700/50 rounded-2xl backdrop-blur-sm border border-emerald-200/50 group-hover:shadow-2xl transition-all duration-500">
              <div className="w-16 h-16 bg-gradient-to-r from-emerald-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-xl">
                <span className="text-2xl font-black text-white drop-shadow-lg">{stat.value}</span>
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{t('about.stats.' + stat.label.toLowerCase())}</h4>
                <p className="text-sm text-gray-600 dark:text-slate-400 mt-1">Achievement milestone</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default AboutTimeline;

