import React from 'react';

const SkillCard = ({ skill }) => {
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-white dark:bg-black border border-black/10 dark:border-white/10 p-8 hover:border-emerald-400 hover:shadow-2xl transition-all duration-300">
      <div className="relative z-10">
        <div className="w-full h-48 mx-auto mb-6 rounded-2xl overflow-hidden shadow-2xl group-hover:scale-105 transition-transform">
          <img 
            src={skill.image} 
            alt={skill.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <h3 className="text-2xl font-bold text-center text-black dark:text-white mb-4 group-hover:text-emerald-400 transition-colors">{skill.name}</h3>
        <div className="w-full bg-black/10 dark:bg-white/10 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-emerald-400 to-emerald-600 h-2 rounded-full shadow-md" 
            style={{width: `${skill.level}%`}}
          ></div>
        </div>
        <div className="text-right mt-2 text-sm font-mono text-gray-500 dark:text-slate-400 font-bold">{skill.level}%</div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-400/10 to-emerald-500/20 -z-10 opacity-0 group-hover:opacity-100 transition-all blur-xl" />
    </div>
  );
};

export default SkillCard;

