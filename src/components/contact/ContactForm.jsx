import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const ContactForm = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Integrate EmailJS or backend
    setStatus(t('contact.success'));
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <motion.form 
      onSubmit={handleSubmit}
      className="space-y-6"
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
    >
      <div>
        <label className="block text-sm font-semibold text-black dark:text-white mb-2">
          {t('contact.name')}
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          className="w-full p-4 rounded-2xl bg-white dark:bg-black/50 border border-black/20 dark:border-white/20 focus:border-emerald-400 focus:outline-none transition-colors"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-black dark:text-white mb-2">
          {t('contact.email')}
        </label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({...formData, email: e.target.value})}
          className="w-full p-4 rounded-2xl bg-white dark:bg-black/50 border border-black/20 dark:border-white/20 focus:border-emerald-400 focus:outline-none transition-colors"
          required
        />
      </div>
      <div>
        <label className="block text-sm font-semibold text-black dark:text-white mb-2">
          {t('contact.message')}
        </label>
        <textarea
          rows="5"
          value={formData.message}
          onChange={(e) => setFormData({...formData, message: e.target.value})}
          className="w-full p-4 rounded-2xl bg-white dark:bg-black/50 border border-black/20 dark:border-white/20 focus:border-emerald-400 focus:outline-none transition-colors resize-vertical"
          required
        />
      </div>
      <motion.button
        type="submit"
        className="w-full bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 text-white font-bold py-4 px-8 rounded-2xl shadow-lg hover:shadow-emerald-500/50 transition-all"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {t('contact.send')}
      </motion.button>
      {status && (
        <motion.p 
          className="text-center font-semibold p-4 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {status}
        </motion.p>
      )}
    </motion.form>
  );
};

export default ContactForm;

