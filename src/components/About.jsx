import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  // SVG Star definition for decorations
  const StarIcon = ({ className }) => (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`text-black ${className}`}
      width="24"
      height="24"
    >
      <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
    </svg>
  );

  return (
    <section
      id="about"
      className="relative w-full min-h-screen bg-brand-red text-white py-32 px-6 md:px-12 flex flex-col justify-center overflow-hidden z-10"
    >
      {/* Background Ambient Drifting Lights */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-black/10 rounded-full blur-[140px] pointer-events-none animate-drift" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-white/5 rounded-full blur-[130px] pointer-events-none animate-drift [animation-delay:-5s]" />

      {/* Floating Star Decorations */}
      <div className="absolute top-1/4 left-10 md:left-24 animate-pulse-slow">
        <StarIcon className="w-6 h-6 md:w-8 md:h-8 text-black/20" />
      </div>
      <div className="absolute bottom-1/4 right-10 md:right-32 animate-pulse-slow" style={{ animationDelay: '1.5s' }}>
        <StarIcon className="w-8 h-8 md:w-12 md:h-12 text-black/10" />
      </div>

      <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10 px-0 md:px-8">
        {/* Left Column: Hanging Lanyard ID Badge */}
        <div className="lg:col-span-5 flex flex-col items-center relative min-h-[500px]">
          {/* Simulated Lanyard Lanyard Strap */}
          <div className="absolute -top-32 w-[3px] bg-gradient-to-b from-black to-neutral-900 h-48 left-1/2 -translate-x-1/2 z-0" />

          {/* Lanyard Ring and Clip */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
            {/* Split ring */}
            <div className="w-6 h-6 rounded-full border-[3px] border-neutral-700 bg-black" />
            {/* Metal Clip */}
            <svg width="18" height="24" viewBox="0 0 18 24" className="text-neutral-700 fill-current -mt-1">
              <path d="M9,0 C12,0 14,2 14,5 L14,14 L4,14 L4,5 C4,2 6,0 9,0 Z" opacity="0.8" />
              <rect x="6" y="10" width="6" height="12" rx="1" fill="#FF2A2A" />
              <circle cx="9" cy="18" r="2" fill="#FFFFFF" />
            </svg>
          </div>

          {/* ID Card Wrapper with tilt and swing animation */}
          <motion.div
            initial={{ rotate: -8, y: 50, opacity: 0 }}
            whileInView={{ rotate: -3, y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 80, damping: 12, delay: 0.2 }}
            whileHover={{ rotate: 1, scale: 1.03, y: -5 }}
            className="mt-28 w-80 bg-neutral-950/90 backdrop-blur-xl rounded-2xl p-6 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] border border-white/10 relative z-20 flex flex-col items-center select-none"
          >
            {/* Hole Punch for lanyard clip */}
            <div className="w-10 h-3 rounded-full bg-black/80 absolute top-4 left-1/2 -translate-x-1/2 flex items-center justify-center border border-white/5">
              <div className="w-4 h-1.5 rounded-full bg-[#0d0d10]" />
            </div>

            {/* Profile Picture */}
            <div className="w-full aspect-square rounded-xl overflow-hidden mt-6 bg-neutral-950 border border-white/5 relative shadow-inner">
              <img
                src="/hero1.jpeg"
                alt="Developer Profile"
                className="w-full h-full object-cover grayscale contrast-125 brightness-95"
              />
              <div className="absolute inset-0 bg-brand-red/10 mix-blend-overlay" />
            </div>

            {/* Card Information */}
            <div className="w-full text-center mt-6 space-y-1">
              <span className="text-[10px] tracking-[0.3em] uppercase font-bold text-brand-red">Developer Pass</span>
              <h3 className="font-display text-xl font-bold text-white tracking-tight uppercase">Pradeep. M</h3>
              <p className="text-xs text-white/50 tracking-wider">Data Analyst</p>
            </div>

            {/* Simulated Badge Barcode */}
            <div className="w-full mt-6 pt-4 border-t border-white/5 flex flex-col items-center">
              <div className="w-full h-8 bg-white/5 flex items-center justify-center rounded px-2 opacity-60 overflow-hidden border border-white/5">
                {/* Visual barcode representation */}
                <div className="flex w-full h-full items-stretch justify-between py-1 bg-black/35 px-1 rounded-sm">
                  {[4, 2, 8, 1, 6, 3, 7, 2, 5, 8, 2, 4, 6, 1, 9, 3, 5, 2].map((w, i) => (
                    <div
                      key={i}
                      className="bg-white/80"
                      style={{ width: `${w}px` }}
                    />
                  ))}
                </div>
              </div>
              <span className="text-[8px] tracking-[0.4em] text-white/30 mt-1.5 font-mono">ID: #0906-2026-LS</span>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Narrative Introduction */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-black text-6xl md:text-8xl tracking-tight leading-none mb-6 bg-gradient-to-r from-white via-white to-neutral-200 bg-clip-text text-transparent uppercase"
          >
            Hello!
          </motion.h2>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-6 text-lg md:text-xl text-white/95 font-light leading-relaxed max-w-2xl"
          >
            <p>
              I am <strong className="font-bold text-black uppercase tracking-wide">Pradeep M.</strong>, an Integrated M.Tech Software Engineering graduate from Vellore Institute Of Technology (VIT) with a passion for transforming data into actionable insights.
            </p>
            <p className="text-white/90">
              I specialize in data analysis, visualization, and business intelligence using <strong className="font-bold underline decoration-white decoration-2 underline-offset-4 text-white">Python</strong>, <strong className="font-bold underline decoration-white decoration-2 underline-offset-4 text-white">SQL</strong>, <strong className="font-bold underline decoration-white decoration-2 underline-offset-4 text-white">Power BI</strong>, <strong className="font-bold underline decoration-white decoration-2 underline-offset-4 text-white">Excel</strong>, and <strong className="font-bold underline decoration-white decoration-2 underline-offset-4 text-white">MySQL</strong> to solve real-world problems through data-driven decision-making.
            </p>
          </motion.div>

          {/* Technology Skills Grid (Floating logos) */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12"
          >
            <span className="text-xs uppercase tracking-widest font-extrabold text-black block mb-6 font-mono">
              Core Stack
            </span>
            <div className="flex items-center gap-6 md:gap-8">
              {/* Python SVG Logo */}
              <motion.div
                whileHover={{ scale: 1.15, rotate: 10 }}
                className="animate-float flex items-center justify-center w-20 h-20 bg-black/30 backdrop-blur-md rounded-2xl border border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.3)] cursor-pointer hover:border-white/50 transition-all duration-300"
                title="Python"
              >
                <svg viewBox="0 0 24 24" className="w-12 h-12 text-white fill-none stroke-current" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2H9a5 5 0 0 0-5 5v3a5 5 0 0 0 5 5h6a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-3a5 5 0 0 1-5-5" />
                  <path d="M12 22h3a5 5 0 0 0 5-5v-3a5 5 0 0 0-5-5H9a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3h3a5 5 0 0 1 5 5" />
                  <circle cx="8" cy="6" r="1" fill="currentColor" />
                  <circle cx="16" cy="18" r="1" fill="currentColor" />
                </svg>
              </motion.div>

              {/* SQL SVG Logo */}
              <motion.div
                whileHover={{ scale: 1.15, rotate: -10 }}
                className="animate-float flex items-center justify-center w-20 h-20 bg-black/30 backdrop-blur-md rounded-2xl border border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.3)] cursor-pointer hover:border-white/50 transition-all duration-300"
                style={{ animationDelay: '1s' }}
                title="SQL / Database"
              >
                <svg viewBox="0 0 24 24" className="w-12 h-12 text-white fill-none stroke-current" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <ellipse cx="12" cy="5" rx="9" ry="3" />
                  <path d="M3 5v6c0 1.66 4 3 9 3s9-1.34 9-3V5" />
                  <path d="M3 11v6c0 1.66 4 3 9 3s9-1.34 9-3v-6" />
                </svg>
              </motion.div>

              {/* PowerBI SVG Logo */}
              <motion.div
                whileHover={{ scale: 1.15, rotate: 8 }}
                className="animate-float flex items-center justify-center w-20 h-20 bg-black/30 backdrop-blur-md rounded-2xl border border-white/10 shadow-[0_15px_30px_rgba(0,0,0,0.3)] cursor-pointer hover:border-white/50 transition-all duration-300"
                style={{ animationDelay: '2s' }}
                title="Power BI"
              >
                <svg viewBox="0 0 24 24" className="w-12 h-12 text-white fill-none stroke-current" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="14" width="4" height="6" rx="1" />
                  <rect x="10" y="8" width="4" height="12" rx="1" />
                  <rect x="17" y="3" width="4" height="17" rx="1" />
                </svg>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Curved flowing divider transition to next section */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[40px] md:h-[60px] text-white fill-current"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,55.05,15.75,83.55,21.67,163.63,38.31,243.68,52.3,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  );
};

export default About;
