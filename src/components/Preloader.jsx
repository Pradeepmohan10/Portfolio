import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const Preloader = ({ finishLoading }) => {
  useEffect(() => {
    // Wait for logo fill to complete, then auto-close preloader
    const timer = setTimeout(() => {
      finishLoading();
    }, 2400);

    return () => clearTimeout(timer);
  }, [finishLoading]);

  // Shutter panel animation
  const shutterVariants = {
    initial: {
      y: 0,
    },
    exit: {
      y: "-100%",
      transition: {
        duration: 1.2,
        ease: [0.76, 0, 0.24, 1], // Premium luxury easing
      }
    }
  };

  // Text fill reveal animation (Upward water fill)
  const logoFillVariants = {
    initial: {
      clipPath: "inset(100% 0% 0% 0%)",
    },
    animate: {
      clipPath: "inset(0% 0% 0% 0%)",
      transition: {
        duration: 1.6,
        ease: [0.76, 0, 0.24, 1],
        delay: 0.3,
      }
    },
    exit: {
      opacity: 0,
      scale: 0.88,
      transition: {
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1],
      }
    }
  };

  return (
    <motion.div
      variants={shutterVariants}
      initial="initial"
      exit="exit"
      className="fixed inset-0 w-full h-full bg-brand-red flex flex-col items-center justify-center select-none"
      style={{ zIndex: 100000 }}
    >
      <div className="relative flex flex-col items-center justify-center text-center">
        {/* Pradeep's Container */}
        <div className="relative flex items-center justify-center">
          {/* Layer 1: Dark Transparent Background Text */}
          <span className="font-display font-bold tracking-tighter text-6xl md:text-[8rem] text-black/15 select-none leading-none">
            Pradeep's
          </span>

          {/* Layer 2: White Foreground Text with Upward Clip-Path Water Fill */}
          <motion.span
            variants={logoFillVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="absolute font-display font-bold tracking-tighter text-6xl md:text-[8rem] text-white select-none leading-none"
          >
            Pradeep's
          </motion.span>
        </div>

        {/* Portfolio text (static, no fill animation) */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
          exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.5 } }}
          className="font-display font-bold uppercase tracking-[0.25em] text-2xl md:text-4xl text-white mt-4 select-none"
        >
          Portfolio
        </motion.span>
      </div>
    </motion.div>
  );
};

export default Preloader;
