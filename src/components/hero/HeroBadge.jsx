import React from 'react';

const HeroBadge = () => {
  return (
    <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full mb-8 border border-white/20">
      <div className="w-3 h-3 bg-emerald-400 rounded-full animate-ping" />
      <span className="font-semibold text-slate-300">Available for work</span>
    </div>
  );
};

export default HeroBadge;

