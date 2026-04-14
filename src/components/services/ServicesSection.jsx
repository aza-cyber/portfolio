import React from 'react';
import ServiceCard from './ServiceCard';

const services = [
  {
    title: 'Web Development',
    description: 'I build modern, responsive, and scalable web applications using React, Node.js, and MySQL tailored to business needs.'
  },
  {
    title: 'Mobile App Development',
    description: 'I develop Android applications using Kotlin with features like authentication, booking systems, and notifications.'
  },
  {
    title: 'Backend & APIs',
    description: 'I create secure RESTful APIs and backend systems to power web and mobile applications.'
  },
  {
    title: 'UI & Frontend',
    description: 'I design and implement clean, responsive user interfaces using React, HTML, CSS, and Bootstrap.'
  },
  {
    title: 'IT Support',
    description: 'I provide technical support including system troubleshooting, software installation, and maintenance.'
  },
  {
    title: 'Networking & System Setup',
    description: 'I assist with basic networking, system setup, and resolving connectivity issues.'
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-slate-900/50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent mb-4">
            My Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full mx-auto" />
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} title={service.title} description={service.description} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
