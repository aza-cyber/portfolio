import React, { createContext, useState, useEffect } from 'react';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import i18next from './i18n.js';
import Home from './pages/Home.jsx';
import './index.css';

export const ThemeContext = createContext();

function App() {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      <I18nextProvider i18n={i18next}>
        <Home />
      </I18nextProvider>
    </ThemeContext.Provider>
  );
}

export default App;

