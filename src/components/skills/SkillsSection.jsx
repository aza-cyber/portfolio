import React from 'react';
import SkillCard from './SkillCard';

const skills = [
  { name: "Laravel (PHP)", level: 90 },
  { name: "Node.js & Express", level: 85 },
  { name: "React.js", level: 80 },
  { name: "MySQL", level: 90 },
  { name: "REST APIs", level: 88 },
  { name: "Git & GitHub", level: 95 },
];

const moreSkills = [
  { name: "HTML5 & CSS3", level: 85 },
  { name: "JavaScript (ES6+)", level: 85 },
  { name: "Bootstrap", level: 80 },
  { name: "Kotlin (Android)", level: 75 },
  { name: "Firebase", level: 78 },
];

const systemSkills = [
  { name: "System Debugging", level: 92 },
  { name: "Computer Troubleshooting", level: 90 },
  { name: "Windows Installation & Setup", level: 88 },
  { name: "Basic Networking (LAN/IP)", level: 80 },
  { name: "Software Installation", level: 90 },
];

const backendSkills = [
  { name: "Database Optimization", level: 88 },
  { name: "API Integration", level: 85 },
  { name: "MVC Architecture", level: 82 },
  { name: "Authentication Systems", level: 85 },
];

const languages = [
  { name: "English (Fluent)", level: 100 },
  { name: "Swahili (Fluent)", level: 100 },
];

const allSkills = [...skills, ...moreSkills, ...systemSkills, ...backendSkills, ...languages];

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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allSkills.map((skill, index) => (
            <SkillCard key={index} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
