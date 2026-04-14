import React from 'react';

const ToolCard = ({ tool }) => {
  return (
    <div className="p-6 bg-slate-800/50 rounded-xl hover:bg-slate-700 transition-all">
      <div className="text-3xl mb-3">{tool.icon}</div>
      <div className="font-semibold">{tool.name}</div>
    </div>
  );
};

export default ToolCard;

