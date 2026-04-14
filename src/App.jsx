import React, { createContext, useState, useEffect } from 'react';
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
      <Home />
    </ThemeContext.Provider>
  );
}

export default App;

