import React from 'react';\nimport { portfolioData } from '../../data/portfolioData.js';\nimport SkillCard from './SkillCard';

const { skills } = portfolioData;

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent mb-4">
            Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full mx-auto" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">\n          {skills.map((skill, index) => (\n            <SkillCard key={index} skill={skill} />\n          ))}\n        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
