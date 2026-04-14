import React from 'react';
import { portfolioData } from '../../data/portfolioData.js';
import AboutCard from './AboutCard';

const AboutSection = () => {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-20 bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent mb-4">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full mx-auto" />
        </div>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <p className="text-xl leading-relaxed mb-8 max-w-2xl">{about.bio}</p>
            <div className="grid grid-cols-3 gap-6">
              {about.stats.map((stat, index) => (
                <AboutCard key={index} value={stat.value} label={stat.label} />
              ))}
            </div>
          </div>
          <div className="order-first lg:order-last">
            <img src="/images/profile-resized.jpg" alt="Azagard Chaula" className="w-full max-w-md mx-auto rounded-3xl shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
