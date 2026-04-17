import React, { useContext } from 'react';
import { Menu, X, Sun, Moon, Globe, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { ThemeContext } from '../../App';
import { useTranslation } from 'react-i18next';

export default function Navbar({ menuOpen, setMenuOpen, scrollToSection, activeSection }) {
  const { i18n } = useTranslation();
  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Skills', id: 'skills' },
    { label: 'Tools', id: 'tools' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
  ];

  const closeMenu = () => setMenuOpen(false);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    closeMenu();
  };

  return (
    <ThemeContext.Consumer>
      {({ darkMode, toggleTheme }) => (
        <>
          <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="sticky top-0 z-50 border-b border-black/10 dark:border-white/10 bg-white/95 dark:bg-black/95 backdrop-blur-2xl shadow-xl"
          >
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
              <motion.a 
                href="#home" 
                onClick={(e) => { e.preventDefault(); scrollToSection('home'); closeMenu(); }} 
                className="text-2xl font-black bg-gradient-to-r from-primary-500 via-chocolate-500 to-primary-600 bg-clip-text text-transparent"
              >
                Azigard
              </motion.a>
              <nav className="hidden lg:flex items-center gap-8">
                {navItems.map((item) => (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
                    className={`text-base font-semibold ${
                      activeSection === item.id 
                        ? 'bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent font-bold underline decoration-emerald-400 decoration-2 underline-offset-4' 
                        : 'text-gray-600 dark:text-slate-300'
                    } hover:text-black dark:hover:text-white transition-all duration-200`}
                  >
                    {item.label}
                  </motion.a>
                ))}
                <div className="flex gap-1">
                  <motion.button 
                    onClick={() => changeLanguage('en')}
                    className={`p-2 rounded-xl font-bold text-sm ${i18n.language === 'en' ? 'bg-emerald-500 text-white shadow-lg' : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10'}`}
                    whileHover={{ scale: 1.05 }}
                  >
                    EN
                  </motion.button>
                  <motion.button 
                    onClick={() => changeLanguage('sw')}
                    className={`p-2 rounded-xl font-bold text-sm ${i18n.language === 'sw' ? 'bg-emerald-500 text-white shadow-lg' : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10'}`}
                    whileHover={{ scale: 1.05 }}
                  >
                    SW
                  </motion.button>
                  <motion.a 
                    href="/resume-azigard.pdf" 
                    download="Azigard-Resume.pdf"
                    className="p-2 rounded-xl bg-gradient-to-r from-emerald-400 to-blue-500 hover:from-emerald-500 hover:to-blue-600 text-white shadow-lg hover:shadow-xl transition-all duration-200 ml-1 flex items-center gap-1 text-xs font-bold"
                    whileHover={{ scale: 1.05 }}
                  >
                    <Download className="w-4 h-4" /> Download Resume
                  </motion.a>
                </div>
                <motion.button onClick={toggleTheme} className="p-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10">
                  {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </motion.button>
              </nav>
              <motion.button className="lg:hidden" onClick={() => setMenuOpen(!menuOpen)}>
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </motion.button>
            </div>
          </motion.header>

          {/* Mobile Menu Overlay */}
          {menuOpen && (
            <motion.div 
              className="lg:hidden fixed inset-0 z-[60] bg-black/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div 
                className="fixed right-0 top-0 h-full w-80 bg-white/95 dark:bg-black/95 backdrop-blur-2xl border-l border-black/10 dark:border-white/10 shadow-2xl flex flex-col p-8"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              >
                <div className="flex items-center justify-between mb-12">
                  <motion.button onClick={closeMenu} className="p-2 rounded-xl bg-black/5 hover:bg-black/10">
                    <X className="w-6 h-6" />
                  </motion.button>
                </div>
                <nav className="flex-1 flex flex-col gap-6">
                  {navItems.map((item) => (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => { e.preventDefault(); scrollToSection(item.id); closeMenu(); }}
                      className={`text-xl font-semibold block py-3 px-4 rounded-lg ${
                        activeSection === item.id 
                          ? 'bg-gradient-to-r from-emerald-400 via-blue-400 to-purple-400 bg-clip-text text-transparent font-bold shadow-md' 
                          : 'text-gray-700 dark:text-slate-200'
                      } hover:text-black dark:hover:text-white transition-all duration-200`}
                      whileHover={{ x: 8 }}
                    >
                      {item.label}
                    </motion.a>
                  ))}
                </nav>
                <div className="flex gap-2 mb-4">
                  <motion.button 
                    onClick={() => changeLanguage('en')}
                    className={`flex-1 p-3 rounded-xl font-bold text-sm ${i18n.language === 'en' ? 'bg-emerald-500 text-white shadow-lg' : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10'}`}
                    whileHover={{ scale: 1.05 }}
                  >
                    EN
                  </motion.button>
                  <motion.button 
                    onClick={() => changeLanguage('sw')}
                    className={`flex-1 p-3 rounded-xl font-bold text-sm ${i18n.language === 'sw' ? 'bg-emerald-500 text-white shadow-lg' : 'bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10'}`}
                    whileHover={{ scale: 1.05 }}
                  >
                    SW
                  </motion.button>
                </div>
                <motion.button 
                  onClick={() => { toggleTheme(); closeMenu(); }}
                  className="p-3 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 mt-auto self-start"
                  whileHover={{ scale: 1.05 }}
                >
                  {darkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </>
      )}
    </ThemeContext.Consumer>
  );
}
