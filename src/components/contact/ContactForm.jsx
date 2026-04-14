import React, { useState, useEffect } from 'react';
import emailjs, { init } from '@emailjs/browser';
import { motion } from 'framer-motion';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  useEffect(() => {
    init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    const templateParams = {
      from_name: formData.name || 'Anonymous',
      reply_to: formData.email || 'no-reply@example.com',
      message: formData.message || 'No message provided',
      user_email: formData.email || 'no-reply@example.com',
      sender_email: formData.email || 'no-reply@example.com'
    };

    console.log('Sending with params:', templateParams); // Debug log

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams
      );
      
      setStatus('Message sent successfully! I\'ll get back to you within 24 hours.');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus('Failed to send message. Please try again.');
      console.error('EmailJS error:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <input
        type="text"
        placeholder="Your name"
        value={formData.name}
        onChange={(e) => setFormData({...formData, name: e.target.value})}
        className="w-full p-4 rounded-2xl bg-slate-800 border border-slate-700 focus:border-emerald-400 focus:outline-none transition-colors"
        required
      />
      <input
        type="email"
        placeholder="your@email.com"
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
        className="w-full p-4 rounded-2xl bg-slate-800 border border-slate-700 focus:border-emerald-400 focus:outline-none transition-colors"
        required
      />
      <textarea
        rows="5"
        placeholder="Your message"
        value={formData.message}
        onChange={(e) => setFormData({...formData, message: e.target.value})}
        className="w-full p-4 rounded-2xl bg-slate-800 border border-slate-700 focus:border-emerald-400 focus:outline-none transition-colors resize-none"
        required
      />
      <motion.button 
        type="submit" 
        className="w-full p-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl shadow-lg hover:shadow-emerald-500/50 transition-all"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        disabled={status === 'Sending...'}
      >
        {status === 'Sending...' ? 'Sending...' : 'Send Message'}
      </motion.button>
      {status && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-4 rounded-2xl text-center font-semibold ${
            status.includes('successfully') ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/50' : 
            'bg-red-500/20 text-red-300 border border-red-400/50'
          }`}
        >
          {status}
        </motion.div>
      )}
    </form>
  );
};

export default ContactForm;
