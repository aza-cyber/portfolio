import React, { useState } from 'react';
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
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen">
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} scrollToSection={scrollToSection} />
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
