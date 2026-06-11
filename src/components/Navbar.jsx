import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Certifications', href: '#certifications' },
    { name: 'Contact', href: '#contact' },
  ];

  const menuVariants = {
    hidden: {
      y: '-100%',
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: [0.76, 0, 0.24, 1],
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
    exit: {
      y: '-100%',
      opacity: 0,
      transition: {
        duration: 0.4,
        ease: [0.76, 0, 0.24, 1],
      },
    },
  };

  const linkItemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { ease: 'easeOut', duration: 0.4 } },
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.0 }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled
          ? 'py-4 bg-[#0b0b0b]/80 border-b border-white/5 backdrop-blur-xl'
          : 'py-8 bg-transparent'
          }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-16 flex items-center justify-between">
          {/* Left: Brand Logo */}
          <a href="#home" className="flex items-center text-2xl md:text-3xl font-display font-bold text-white tracking-tight">
            Pradeep<span className="text-brand-red">.</span>
          </a>

          {/* Center: Navigation Links (Desktop) */}
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative group text-sm font-medium uppercase tracking-widest text-white/90 hover:text-white transition-colors duration-300"
              >
                {link.name}
                <span className="absolute -bottom-1.5 left-0 w-0 h-[2px] bg-brand-red transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Right: Glassmorphism CTA Button */}
          <div className="hidden md:block">
            <a
              href="#contact"
              className="px-5 py-3 rounded-full bg-white text-black font-semibold text-xs uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-[0_10px_25px_rgba(255,255,255,0.15)]"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile: Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex items-center justify-center p-2 text-white/80 hover:text-white focus:outline-none z-50"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Slide-Down Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 w-full h-screen bg-brand-red z-40 flex flex-col justify-center px-8 md:px-16"
          >
            <div className="flex flex-col space-y-8 text-left max-w-lg">
              <span className="text-xs uppercase tracking-widest text-white/50 font-bold mb-4">Navigation</span>
              {navLinks.map((link) => (
                <motion.div key={link.name} variants={linkItemVariants}>
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block text-4xl md:text-5xl font-display font-extrabold text-white tracking-tight hover:text-black transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </motion.div>
              ))}
              <motion.div variants={linkItemVariants} className="pt-6">
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-block px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest bg-black text-white hover:bg-white hover:text-black transition-colors duration-300"
                >
                  Hire Me
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
