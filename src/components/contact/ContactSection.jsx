import React from 'react';
import ContactForm from './ContactForm';
import { portfolioData } from '../../data/portfolioData.js';

const ContactSection = () => {
  const { contact } = portfolioData;

  return (
    <section id="contact" className="py-20 bg-slate-900/50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent mb-4">
            Get In Touch
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full mx-auto" />
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-white">
            <h3 className="text-2xl font-bold mb-6">Let's talk about your project</h3>
            <p className="text-slate-300 mb-8 leading-relaxed">
              Ready to bring your ideas to life? I'd love to hear about your project and discuss how I can help.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl">
                <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
                  📧
                </div>
                <div>
                  <p className="font-semibold">Email</p>
                  <a href={`mailto:${contact.email}`} className="text-slate-300 hover:text-white">{contact.email}</a>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-xl">
                <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
                  📱
                </div>
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-slate-300">{contact.phone}</p>
                </div>
              </div>
            </div>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

