import React from 'react';

const ToolsSection = () => {
  const tools = [
    'VS Code',
    'Git & GitHub',
    'Postman',
    'Docker',
    'Figma',
    'Linux & Windows',
    'Android Studio',
    'MySQL Workbench / phpMyAdmin',
    'XAMPP',
    'Vercel / Netlify'
  ];

  return (
    <section id="tools" className="py-20 bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent mb-4 flex items-center justify-center gap-3 mx-auto">
            <span className="text-3xl">🛠️</span>
            Tools & Technologies
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full mx-auto" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-4 text-center">
          {tools.map((tool, index) => (
            <div key={index} className="p-6 bg-slate-800/50 rounded-2xl border border-white/20 hover:border-emerald-400 hover:shadow-xl transition-all group cursor-default">
              <div className="text-xl mb-1 font-semibold text-white group-hover:text-emerald-400 transition-colors">{tool}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
