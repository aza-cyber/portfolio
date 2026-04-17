import React from 'react';

const ToolCard = ({ tool }) => {
  return (
    <div className="group relative overflow-hidden rounded-3xl bg-white dark:bg-black border border-black/10 dark:border-white/10 p-6 hover:border-emerald-400 hover:shadow-2xl transition-all duration-300 cursor-pointer">
      <div className="relative z-10">
        <div className="w-full h-48 mx-auto mb-4 rounded-2xl overflow-hidden shadow-xl group-hover:scale-105 transition-transform">
          <img 
            src={tool.image} 
            alt={tool.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
        <h3 className="text-xl font-bold text-center text-black dark:text-white mb-2 group-hover:text-emerald-400 transition-colors">{tool.name}</h3>
      </div>
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-400/0 to-emerald-500/20 -z-10 opacity-0 group-hover:opacity-100 transition-all duration-500 blur-xl" />
    </div>
  );
};

export default ToolCard;

