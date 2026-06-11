import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';

const LinkedInIcon = ({ size = 16, className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GitHubIcon = ({ size = 16, className = "" }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Footer = () => {
  const footerRef = useRef(null);

  // Parallax tracking for the giant typography
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const textScale = useTransform(scrollYProgress, [0, 1], [0.93, 1]);
  const textOpacity = useTransform(scrollYProgress, [0.1, 1], [0.3, 1]);

  return (
    <footer
      ref={footerRef}
      id="contact"
      className="relative w-full bg-gradient-to-b from-[#060606] via-[#1a0808] to-[#020203] text-[#F4F4F4] pt-28 pb-12 px-6 md:px-12 flex flex-col justify-between overflow-hidden select-none"
    >
      {/* Background drifting glow */}
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-brand-red/10 rounded-full blur-[140px] pointer-events-none animate-drift [animation-delay:-12s]" />

      {/* Floating background particles */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-brand-red/30"
            initial={{
              x: Math.random() * 1200,
              y: Math.random() * 400 + 100,
              scale: Math.random() * 0.8 + 0.4,
              opacity: Math.random() * 0.4 + 0.1
            }}
            animate={{
              y: [null, Math.random() * -150 - 50],
              x: [null, Math.random() * 100 - 50],
              opacity: [0.1, 0.5, 0.1]
            }}
            transition={{
              duration: Math.random() * 10 + 8,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      <div className="max-w-[1440px] mx-auto w-full flex flex-col justify-between h-full relative z-10 px-0 md:px-8">

        {/* Top Information Grid - Centered items */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center border-b border-neutral-900/50 pb-16">
          {/* Capabilities */}
          <div className="flex flex-col items-center space-y-2.5">
            <span className="text-white/40 text-[10px] font-mono uppercase tracking-[0.2em] mb-2">Capabilities</span>
            <span className="text-sm font-light text-emerald-400 flex items-center gap-2 justify-center">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Data Engineering
            </span>
            <span className="text-sm font-light text-emerald-400 flex items-center gap-2 justify-center">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Software Engineering
            </span>
            <span className="text-sm font-light text-emerald-400 flex items-center gap-2 justify-center">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Automation Testing
            </span>
          </div>

          {/* Background */}
          <div className="flex flex-col items-center space-y-2.5">
            <span className="text-white/40 text-[10px] font-mono uppercase tracking-[0.2em] mb-2">Background</span>
            <span className="text-sm font-light text-emerald-400 flex items-center gap-2 justify-center">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Software Quality Assurance
            </span>
            <span className="text-sm font-light text-emerald-400 flex items-center gap-2 justify-center">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Academic Training at VIT
            </span>
            <a
              href="#experience"
              className="text-brand-red text-xs uppercase tracking-widest font-mono hover:underline mt-1"
            >
              View Journey
            </a>
          </div>

          {/* Status */}
          <div className="flex flex-col items-center space-y-2.5">
            <span className="text-white/40 text-[10px] font-mono uppercase tracking-[0.2em] mb-2">Status</span>
            <span className="text-sm font-light text-emerald-400 flex items-center gap-2 justify-center">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for Internships
            </span>
            <span className="text-sm font-light text-emerald-400 flex items-center gap-2 justify-center">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Available for Full Time Employment
            </span>
            <span className="text-xs font-mono text-white/40">EST. 2026</span>
          </div>
        </div>

        {/* Center Hero Branding: Giant centerpiece logo */}
        <div className="w-full flex items-center justify-center my-10 md:my-14 overflow-hidden py-4">
          <motion.h2
            style={{ y: textY, scale: textScale, opacity: textOpacity }}
            className="font-display font-extrabold text-[12vw] md:text-[10vw] tracking-tighter leading-none text-brand-red hover:text-white transition-all duration-700 cursor-pointer select-none text-center uppercase"
          >
            Pradeep
          </motion.h2>
        </div>

        {/* Lower Section: Split Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-10 max-w-6xl mx-auto w-full border-t border-neutral-900/50">

          {/* Left: Lets Work Together */}
          <div className="lg:col-span-6 text-center lg:text-left flex flex-col justify-center">
            <span className="text-brand-red font-mono text-xs uppercase tracking-[0.25em] mb-4 block font-bold">
              Collaboration
            </span>
            <h3 className="font-display font-black text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-[1.0] uppercase bg-gradient-to-r from-white via-white to-brand-red bg-clip-text text-transparent">
              Let's <br />Build Something Great<br />Together
            </h3>
          </div>

          {/* Right: Social Stacked Links */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-end justify-center gap-4 w-full">
            {/* Phone: +916380565064 */}
            <a
              href="tel:+916380565064"
              className="flex items-center gap-4 text-white/70 hover:text-white transition-all duration-300 group font-mono text-xs tracking-widest uppercase border border-neutral-900 bg-[#0c0c0c] hover:border-brand-red hover:bg-brand-red/10 py-4 rounded-full w-80 md:w-[25rem] justify-start px-8 md:px-12 shadow-lg hover:shadow-[0_0_20px_rgba(255,42,42,0.15)]"
            >
              <Phone size={15} className="text-brand-red group-hover:scale-110 transition-transform duration-300 shrink-0" />
              <span>Phone: +91 6380565064</span>
            </a>

            {/* Email */}
            <a
              href="mailto:pradeepmohan1063@gmail.com"
              className="flex items-center gap-4 text-white/70 hover:text-white transition-all duration-300 group font-mono text-xs tracking-widest uppercase border border-neutral-900 bg-[#0c0c0c] hover:border-brand-red hover:bg-brand-red/10 py-4 rounded-full w-80 md:w-[25rem] justify-start px-8 md:px-12 shadow-lg hover:shadow-[0_0_20px_rgba(255,42,42,0.15)]"
            >
              <Mail size={15} className="text-brand-red group-hover:scale-110 transition-transform duration-300 shrink-0" />
              <span>Email: pradeepmohan1063@gmail.com</span>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/pradeepmohan10"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-white/70 hover:text-white transition-all duration-300 group font-mono text-xs tracking-widest uppercase border border-neutral-900 bg-[#0c0c0c] hover:border-brand-red hover:bg-brand-red/10 py-4 rounded-full w-80 md:w-[25rem] justify-start px-8 md:px-12 shadow-lg hover:shadow-[0_0_20px_rgba(255,42,42,0.15)]"
            >
              <LinkedInIcon size={15} className="text-brand-red group-hover:scale-110 transition-transform duration-300 shrink-0" />
              <span>Linked in</span>
            </a>

            {/* GitHub */}
            <a
              href="https://github.com/pradeepmohan1063"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-white/70 hover:text-white transition-all duration-300 group font-mono text-xs tracking-widest uppercase border border-neutral-900 bg-[#0c0c0c] hover:border-brand-red hover:bg-brand-red/10 py-4 rounded-full w-80 md:w-[25rem] justify-start px-8 md:px-12 shadow-lg hover:shadow-[0_0_20px_rgba(255,42,42,0.15)]"
            >
              <GitHubIcon size={15} className="text-brand-red group-hover:scale-110 transition-transform duration-300 shrink-0" />
              <span>Github</span>
            </a>
          </div>
        </div>

        {/* Separator line */}
        <hr className="border-neutral-900 my-8 w-full" />

        {/* Bottom Row */}
        <div className="flex flex-col items-center justify-center text-center space-y-2 text-xs font-mono text-white/40">
          <div className="flex items-center gap-2 justify-center hover:text-white transition-colors duration-300">
            <MapPin size={11} className="text-brand-red" />
            <span>Vellore, Tamilnadu, India</span>
          </div>
          <p>© 2026 Pradeep M. All Rights Received</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
