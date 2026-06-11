import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import ExperienceEducation from './components/ExperienceEducation';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Footer from './components/Footer';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isLoading]);

  return (
    <>
      {/* Fullscreen fixed Preloader with clean exit transitions */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader finishLoading={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Page Content sitting underneath, ready to be revealed */}
      <div className="relative w-full bg-[#0b0b0b] min-h-screen overflow-x-hidden selection:bg-brand-red selection:text-white">
        <Navbar />
        <Hero isAppLoading={isLoading} />
        <About />
        <ExperienceEducation />
        <Skills />
        <Projects />
        <Certifications />
        <Footer />
      </div>
    </>
  );
}

export default App;
