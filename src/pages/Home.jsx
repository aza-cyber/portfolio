import React, { useState, useContext, useEffect } from 'react';
import { ThemeContext } from '../App.jsx';
import Navbar from '../components/layout/Navbar';
import HeroSection from '../components/hero/HeroSection';
import AboutSection from '../components/about/AboutSection';
import ServicesSection from '../components/services/ServicesSection';
import SkillsSection from '../components/skills/SkillsSection';
import ToolsSection from '../components/tools/ToolsSection';
import ProjectsSection from '../components/projects/ProjectsSection';
import ContactSection from '../components/contact/ContactSection';
import Footer from '../components/layout/Footer';

const Home = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { darkMode } = useContext(ThemeContext);
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    const sections = ['home', 'about', 'services', 'skills', 'tools', 'projects', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: '-20% 0px -20% 0px' }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-black text-white' : 'bg-white text-black'}`}>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} scrollToSection={scrollToSection} activeSection={activeSection} />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <SkillsSection />
      <ToolsSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Home;

