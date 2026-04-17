import React from 'react';
import { motion } from 'framer-motion';

const ProjectCard = ({ project }) => {
  return (
    <div className="group rounded-3xl bg-white dark:bg-black/80 border border-black/10 dark:border-white/10 overflow-hidden hover:border-emerald-400 transition-all">
      <img src={project.image || '/images/project-1.jpg'} alt={project.title} className="w-full h-64 object-cover group-hover:scale-105 transition-transform" />
      <div className="p-8">
        <h3 className="text-2xl font-bold text-black dark:text-white mb-4">{project.title}</h3>
        <p className="text-gray-600 dark:text-slate-400 mb-6 leading-relaxed">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag, index) => (
            <span key={index} className="px-3 py-1 bg-black/5 dark:bg-white/10 rounded-full text-sm text-gray-600 dark:text-slate-300">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-4">
          <motion.a 
            href={project.demo} 
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white py-3 px-6 rounded-xl font-semibold text-center transition-all"
            whileHover={{ scale: 1.05 }}
          >
            Live Demo
          </motion.a>
          <motion.a 
            href={project.github} 
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 border border-black/20 dark:border-white/20 hover:border-emerald-400 text-black dark:text-white py-3 px-6 rounded-xl font-semibold text-center transition-all hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
            whileHover={{ scale: 1.05 }}
          >
            GitHub
          </motion.a>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

