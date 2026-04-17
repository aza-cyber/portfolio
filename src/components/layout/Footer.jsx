import React from 'react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  return (
    <footer className="py-12 bg-white dark:bg-black border-t border-black/10 dark:border-white/10">
      <div className="text-center text-black/50 dark:text-white/50">
        <p>&copy; 2024 Azigard. {t('footer')}</p>
      </div>
    </footer>
  );
};

export default Footer;

