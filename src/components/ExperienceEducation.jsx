import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, GraduationCap, Briefcase } from 'lucide-react';

const ExperienceEducation = () => {
  const sectionRef = useRef(null);

  // Scroll tracking for drawing the timeline path
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end end"]
  });

  // Transform scroll progress to strokeDashoffset
  const pathLength = useTransform(scrollYProgress, [0, 0.9], [0, 1]);

  const cards = [
    {
      step: "01",
      type: "internship",
      title: "Student Intern",
      organization: "Nokia",
      duration: "Aug 2025 - May 2026",
      desc: [
        "Testing newly developed features on Nokia's OLT devices (7360 FX, 7362 DF, fiber access nodes, LTs, and NTs).",
        "Focused on manual and automation testing using Robot Framework and debugging issues on fixed networks with GPON and XGSPON ONTs.",
        "Led regression testing for delivered features in physical devices and host-simulated environments.",
        "Improved test coverage and validation efficiency through automation-driven testing approaches."
      ],
      rotation: "rotate-[1.5deg]",
      position: "md:col-start-7 md:col-end-12 text-left",
      align: "right",
      icon: <Briefcase className="w-5 h-5 text-white" />
    },
    {
      step: "02",
      type: "education",
      title: "Integrated M.Tech Software Engineering",
      organization: "Vellore Institute of Technology",
      duration: "2021 - 2026",
      desc: [
        "CGPA: 8.0 / 10.0",
        "Rigorous 5-year integrated program focusing on Advanced Software Engineering, Object-Oriented Programming, Database Management Systems, and Computer Science fundamentals."
      ],
      rotation: "rotate-[-1.5deg]",
      position: "md:col-start-2 md:col-end-7 text-left md:translate-y-[220px]",
      align: "left",
      icon: <GraduationCap className="w-5 h-5 text-white" />
    },
    {
      step: "03",
      type: "education",
      title: "12th Grade",
      organization: "Shrishti Matriculation Higher Secondary School",
      duration: "2020 - 2021",
      desc: [
        "Percentage: 89.96%",
        "Specialized coursework in Mathematics, Physics, Chemistry, and Computer Science."
      ],
      rotation: "rotate-[1.5deg]",
      position: "md:col-start-7 md:col-end-12 text-left md:translate-y-[520px]",
      align: "right",
      icon: <GraduationCap className="w-5 h-5 text-white" />
    }
  ];

  // Active / Inactive card animation states
  const cardVariants = {
    inactive: {
      backgroundColor: 'rgba(255, 255, 255, 0.8)',
      color: '#171717',
      borderColor: 'rgba(0, 0, 0, 0.08)',
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05)',
      scale: 1,
    },
    active: {
      backgroundColor: '#FF2A2A',
      color: '#ffffff',
      borderColor: '#FF2A2A',
      boxShadow: '0 25px 50px -12px rgba(255, 42, 42, 0.25)',
      scale: 1.03,
    }
  };

  // Variants for child elements to adapt to parent active/inactive states
  const orgVariants = {
    inactive: { color: '#FF2A2A' },
    active: { color: '#ffffff' }
  };

  const badgeVariants = {
    inactive: {
      backgroundColor: 'rgba(0, 0, 0, 0.05)',
      color: '#4b5563',
      borderColor: 'rgba(0, 0, 0, 0.08)'
    },
    active: {
      backgroundColor: 'rgba(255, 255, 255, 0.15)',
      color: '#ffffff',
      borderColor: 'rgba(255, 255, 255, 0.2)'
    }
  };

  const calendarIconVariants = {
    inactive: { color: '#FF2A2A' },
    active: { color: '#ffffff' }
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full bg-white text-neutral-900 py-36 px-6 md:px-12 overflow-hidden"
    >
      {/* Background drifting glows */}
      <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] bg-brand-red/5 rounded-full blur-[130px] pointer-events-none animate-drift" />
      <div className="absolute bottom-1/3 right-1/4 w-[450px] h-[450px] bg-brand-red/5 rounded-full blur-[130px] pointer-events-none animate-drift [animation-delay:-8s]" />

      {/* Vertical Side Heading */}
      <div className="absolute left-6 lg:left-12 top-1/2 -translate-y-1/2 font-display font-black text-neutral-900/[0.04] uppercase tracking-[0.3em] select-none text-[8vw] pointer-events-none hidden xl:block" style={{ writingMode: 'vertical-lr' }}>
        JOURNEY
      </div>

      {/* Giant Pathway Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none opacity-[0.02] text-[15vw] font-display font-black text-neutral-900 uppercase tracking-widest z-0 text-center leading-none w-full">
        PATHWAY
      </div>

      {/* Header Section */}
      <div className="max-w-4xl mx-auto text-center mb-32 relative z-10 flex flex-col items-center">
        {/* Badge */}
        <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-neutral-200 text-xs font-semibold uppercase tracking-widest bg-neutral-100/80 shadow-sm mb-6 font-mono text-brand-red">
          Timeline
        </span>

        <h2 className="font-display font-bold text-4xl md:text-6xl tracking-tight leading-none text-neutral-900 max-w-3xl uppercase">
          Education & Internship
        </h2>
        <div className="w-16 h-1 bg-brand-red mt-6 rounded" />

        <p className="mt-6 text-sm md:text-base text-neutral-500 max-w-xl font-light">
          A track record of software engineering training, academic rigor, and hands-on professional testing at Nokia.
        </p>
      </div>

      <div className="max-w-[1440px] mx-auto relative min-h-[1400px] md:min-h-[1350px] px-0 md:px-8">
        {/* Animated timeline background curve */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-[200px] md:w-[600px] pointer-events-none select-none z-0">
          <svg
            viewBox="0 0 600 1000"
            className="w-full h-full stroke-neutral-200 fill-none"
            preserveAspectRatio="none"
          >
            {/* Background static dashed line */}
            <path
              d="M 300,0 C 400,20 450,60 450,110 C 450,160 150,180 150,230 C 150,320 450,350 450,440 C 450,580 300,680 300,1000"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            {/* Animated drawing line with neon glow */}
            <motion.path
              d="M 300,0 C 400,20 450,60 450,110 C 450,160 150,180 150,230 C 150,320 450,350 450,440 C 450,580 300,680 300,1000"
              strokeWidth="3.5"
              className="stroke-brand-red drop-shadow-[0_0_8px_rgba(255,42,42,0.8)]"
              style={{ pathLength }}
            />
          </svg>
        </div>

        {/* Process Cards in Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-16 md:gap-y-0 w-full relative z-10">
          {cards.map((card, idx) => (
            <div key={idx} className={`${card.position} flex items-center justify-center md:justify-start ${card.align === 'left' ? 'md:justify-end' : ''}`}>
              <motion.div
                variants={cardVariants}
                initial="inactive"
                whileInView="active"
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.5, type: 'spring', stiffness: 60 }}
                whileHover={{ 
                  scale: 1.03, 
                  borderColor: 'rgba(255, 42, 42, 0.4)', 
                  boxShadow: '0 30px 60px rgba(0,0,0,0.1), 0 0 30px rgba(255,42,42,0.15)',
                  rotate: card.align === 'left' ? -0.5 : 0.5
                }}
                className={`w-full max-w-lg p-6 md:p-8 rounded-[2rem] border relative ${card.rotation} transition-shadow duration-500`}
              >
                {/* Decorative border lines inside cards */}
                <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-brand-red/35 to-transparent" />

                {/* Icon Circle at top center with gentle pulse animation */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-9 h-9 rounded-full border border-brand-red/30 bg-neutral-950 flex items-center justify-center shadow-[0_0_15px_rgba(255,42,42,0.2)] animate-pulse">
                  {card.icon}
                </div>

                <div className="flex justify-between items-start mt-4 mb-4">
                  <span className="font-display font-bold italic text-3xl opacity-20 block">
                    {card.step}.
                  </span>

                  {/* Calendar Badges */}
                  <motion.span 
                    variants={badgeVariants}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] uppercase tracking-wider font-mono transition-colors duration-300"
                  >
                    <motion.div variants={calendarIconVariants}>
                      <Calendar size={10} />
                    </motion.div>
                    {card.duration}
                  </motion.span>
                </div>

                {/* Heading */}
                <h3 className="font-display font-bold text-xl md:text-2xl tracking-tight text-current text-left">
                  {card.title}
                </h3>

                {/* Organization */}
                <motion.p 
                  variants={orgVariants}
                  className="text-xs uppercase tracking-widest font-extrabold mb-4 text-left font-mono transition-colors duration-300"
                >
                  {card.organization}
                </motion.p>

                {/* Description bullet points */}
                <ul className="space-y-2.5 text-xs md:text-sm leading-relaxed text-left opacity-90 list-disc pl-4 font-light text-current">
                  {card.desc.map((bullet, bIdx) => (
                    <li key={bIdx} className="opacity-80 hover:opacity-100 transition-opacity duration-300">
                      {bullet}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Wave Separator to next section */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[60px] text-[#060606] fill-current">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,55.05,15.75,83.55,21.67,163.63,38.31,243.68,52.3,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  );
};

export default ExperienceEducation;
