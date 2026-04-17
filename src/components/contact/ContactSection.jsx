import React from 'react';
import ContactForm from './ContactForm';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ContactSection = () => {
  const { t } = useTranslation();
  const contactInfo = [
    {
      icon: Mail,
      label: t('contact.email'),
      value: 'azigard.chaula@piesoft.co.tz',
      href: 'mailto:azigard.chaula@piesoft.co.tz'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+255 741 735 909',
      href: 'tel:+255741735909'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Tanzania',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-white/50 dark:bg-black/20">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
<motion.h2 
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent mb-4"
          >
Get In Touch
          </motion.h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full mx-auto" />
        </div>
        <motion.div 
          className="grid lg:grid-cols-2 gap-12 items-start"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="space-y-4">
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.href}
                className="flex items-center gap-4 p-4 bg-black/5 dark:bg-white/5 rounded-xl hover:bg-black/10 dark:hover:bg-white/10 transition-all group"
                whileHover={{ scale: 1.02 }}
              >
                <info.icon className="w-12 h-12 bg-emerald-500 text-white rounded-xl p-3 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-lg text-black dark:text-white">{info.label}</h4>
                  <p className="text-gray-600 dark:text-slate-300">{info.value}</p>
                </div>
              </motion.a>
            ))}
          </div>
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;

