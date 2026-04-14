import React from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { ThemeContext } from '@/App';

export default function Navbar({ menuOpen, setMenuOpen, scrollToSection }) {
  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Skills', id: 'skills' },
    { label: 'Tools', id: 'tools' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <ThemeContext.Consumer>
      {({ darkMode, toggleTheme }) => (
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="sticky top-0 z-50 border-b border-white/10 bg-slate-900/95 backdrop-blur-2xl shadow-xl"
        >
          {/* Navbar content */}
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <motion.a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }} className="text-2xl font-black bg-gradient-to-r from-emerald-400 to-emerald-500 bg-clip-text text-transparent">
              Azigard
            </motion.a>
            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => { e.preventDefault(); scrollToSection(item.id); }}
                  className="text-base font-semibold text-slate-300 hover:text-white"
                >
                  {item.label}
                </motion.a>
              ))}
              <motion.button onClick={toggleTheme} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700">
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </motion.button>
            </nav>
            <motion.button className="lg:hidden" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </motion.button>
          </div>
        </motion.header>
      )}
    </ThemeContext.Consumer>
  );
}
