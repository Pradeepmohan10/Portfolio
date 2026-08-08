import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, ArrowDown } from 'lucide-react';
import heroCover from '../assets/hero1.jpeg';

const Typewriter = ({ texts, speed = 100, delay = 2000 }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;
    const fullText = texts[currentTextIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      }, speed / 2);
    } else {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }, speed);
    }

    if (!isDeleting && currentText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), delay);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentTextIndex((prev) => (prev + 1) % texts.length);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTextIndex, texts, speed, delay]);

  return <span className="typewriter-cursor pr-1 text-white">{currentText}</span>;
};

const Hero = () => {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.muted = false;
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Stagger entrance variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 1.4, // Wait for preloader reveal
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 1, 0.5, 1],
      },
    },
  };

  const playButtonVariants = {
    hidden: { scale: 0.5, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
        delay: 1.8,
      },
    },
  };

  return (
    <section id="home" className="relative w-full h-screen overflow-hidden flex items-center bg-[#FF2A2A]">
      {/* Background Video (no autoplay, fades in when playing) */}
      <video
        ref={videoRef}
        playsInline
        onEnded={() => setIsPlaying(false)}
        className={`absolute top-0 left-0 w-full h-full object-cover z-0 transition-opacity duration-700 ${isPlaying ? 'opacity-80' : 'opacity-0 pointer-events-none'
          }`}
        src="/hero.mp4"
      />

      {/* Cover Image (displayed initially, fades out when video starts playing) */}
      <img
        src={heroCover}
        alt="Hero Cover"
        className={`absolute top-0 left-0 w-full h-full object-cover z-0 transition-opacity duration-700 ${isPlaying ? 'opacity-0 pointer-events-none' : 'opacity-80'
          }`}
      />

      {/* Subtle Bottom Vignette Overlay (keeps background bright red, text legible) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent z-0" />

      {/* Content Container aligned at the bottom */}
      <div className="relative max-w-[1440px] mx-auto px-6 md:pl-16 md:pr-12 w-full h-[92vh] z-10 flex flex-col justify-between md:grid md:grid-cols-12 gap-8 md:items-end pb-4 md:pb-6">

        {/* Left: Text Content moved to bottom-left with reduced size */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="order-2 md:order-none md:col-span-7 flex flex-col items-start text-left pb-4 md:pb-0 max-w-[650px]"
        >
          <motion.h1
            variants={itemVariants}
            className="font-display font-extrabold text-white tracking-tight leading-[1.05]"
          >
            <span className="text-2xl md:text-3xl font-bold block mb-1">Hi, I'm</span>
            <span className="text-white text-5xl md:text-7xl font-black block tracking-tight my-2 bg-gradient-to-r from-white via-white to-white/85 bg-clip-text text-transparent drop-shadow-sm">
              Pradeep. M
            </span>
            <span className="text-white text-xl md:text-4xl font-extrabold block mt-3 font-tech">
              I'm a <Typewriter texts={["Data Engineer", "Data Analyst", "Dashboard Developer", "Ex-Nokia Intern"]} speed={100} delay={2500} />
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-4 max-w-2xl text-xs md:text-sm text-white/85 leading-relaxed font-light hidden md:block"
          >
            I design and build scalable, data-driven solutions and robust backend structures.<br className="hidden md:block" />
            Proficient in <strong className="font-bold underline decoration-white decoration-2 underline-offset-4 text-white">Python</strong>, <strong className="font-bold underline decoration-white decoration-2 underline-offset-4 text-white">SQL</strong>, <strong className="font-bold underline decoration-white decoration-2 underline-offset-4 text-white">PowerBI</strong> and <strong className="font-bold underline decoration-white decoration-2 underline-offset-4 text-white">Excel</strong> with hands-on database and automation experience.
          </motion.p>

          <motion.div variants={itemVariants} className="mt-6 grid grid-cols-3 gap-2 w-full md:flex md:w-auto md:gap-3.5 items-center">
            {/* Primary CTA */}
            <a
              href="#projects"
              className="px-2 py-2.5 md:px-6 md:py-3 text-[9px] min-[375px]:text-[10px] md:text-xs rounded-full bg-white text-black font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-[0_10px_25px_rgba(255,255,255,0.2)] flex items-center justify-center text-center"
            >
              View My Work
            </a>

            {/* Secondary CTA */}
            <a
              href="#contact"
              className="px-2 py-2.5 md:px-6 md:py-3 text-[9px] min-[375px]:text-[10px] md:text-xs rounded-full bg-white text-black font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-[0_10px_25px_rgba(255,255,255,0.2)] flex items-center justify-center text-center"
            >
              Contact
            </a>

            {/* Download resume */}
            <a
              href="https://drive.google.com/file/d/1GBkj3jU-XDMmmIdy0lUtMuxVOWSNQo50/view?usp=drive_link"
              className="px-2 py-2.5 md:px-6 md:py-3 text-[9px] min-[375px]:text-[10px] md:text-xs rounded-full bg-white text-black font-semibold uppercase tracking-wider transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-[0_10px_25px_rgba(255,255,255,0.2)] flex items-center justify-center text-center"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
            </a>
          </motion.div>
        </motion.div>

        {/* Right: Play Reel Button aligned at bottom-right */}
        <div className="order-1 md:order-none md:col-span-4 flex flex-col items-start md:items-end pt-16 md:pt-0 pb-4 md:pb-8">
          <motion.div
            variants={playButtonVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center md:items-end space-y-2 md:space-y-3"
          >
            <button
              onClick={togglePlay}
              className={`group w-16 h-16 md:w-32 md:h-32 rounded-full border border-white/15 bg-white/5 backdrop-blur-md flex flex-col items-center justify-center transition-all duration-500 hover:scale-110 active:scale-95 focus:outline-none relative ${isPlaying
                ? 'hover:border-brand-red/50 hover:shadow-[0_0_40px_rgba(255,42,42,0.4)]'
                : 'hover:border-white/30 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]'
                }`}
              aria-label={isPlaying ? 'Pause Reel' : 'Play Reel'}
            >
              {/* Inner Pulsing Ring when Playing */}
              {isPlaying && (
                <span className="absolute inset-0 rounded-full border border-brand-red animate-ping opacity-25" />
              )}

              {/* Icon */}
              <div className="text-white transition-transform duration-300 group-hover:scale-110">
                {isPlaying ? (
                  <Pause className="w-5 h-5 md:w-7 md:h-7 text-brand-red" />
                ) : (
                  <Play className="w-5 h-5 md:w-7 md:h-7 translate-x-0.5" />
                )}
              </div>
            </button>

            {/* Label */}
            <span className="text-[9px] md:text-[10px] uppercase tracking-widest font-semibold text-white/50">
              {isPlaying ? 'PAUSE' : 'PLAY REEL'}
            </span>
          </motion.div>
        </div>
      </div>

      {/* Bottom Center: Scroll Indicator (Desktop Only) */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:block z-10 pointer-events-none">
        <div className="flex flex-col items-center gap-1.5 text-white/45">
          <span className="text-[9px] uppercase tracking-[0.25em] font-semibold">Scroll Down</span>
          <ArrowDown size={12} className="animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
