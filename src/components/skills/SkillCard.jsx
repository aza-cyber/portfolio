import React from 'react';

const SkillCard = ({ skill }) => {
  return (
    <div className="p-8 rounded-3xl bg-slate-900/70 border border-white/10 group hover:border-emerald-400 transition-all">
      <h3 className="text-2xl font-bold mb-4">{skill.name}</h3>
      <div className="w-full bg-slate-800 rounded-full h-3">
        <div className="bg-gradient-to-r from-emerald-400 to-green-500 h-3 rounded-full" style={{width: `${skill.level}%`}}></div>
      </div>
      <div className="text-right mt-1 text-sm font-mono">{skill.level}%</div>
    </div>
  );
};

export default SkillCard;

