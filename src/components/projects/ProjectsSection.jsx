import React from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import ProjectCard from './ProjectCard';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const ProjectsSection = () => {
  const { t } = useTranslation();
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-20 bg-white/50 dark:bg-black/20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
<motion.h2 
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent mb-4"
          >
Projects
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full mx-auto" />
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.slice(0, 4).map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <motion.a
            href="https://github.com/azigard?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xl font-bold text-emerald-500 hover:text-emerald-600"
            whileHover={{ scale: 1.05 }}
          >
            {t('viewAll')}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

