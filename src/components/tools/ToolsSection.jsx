import React from 'react';\nimport { portfolioData } from '../../data/portfolioData.js';\nimport ToolCard from './ToolCard';

const ToolsSection = () => {\n  const { tools } = portfolioData;\n\n  return (
    <section id="tools" className="py-20 bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent mb-4 flex items-center justify-center gap-3 mx-auto">
            <span className="text-3xl">🛠️</span>
            Tools & Technologies
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full mx-auto" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-8">\n          {tools.map((tool, index) => (\n            <ToolCard key={index} tool={tool} />\n          ))}\n        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
