import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Terminal, Laptop } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code2 className="text-brand-red w-6 h-6 group-hover:scale-110 transition-transform duration-300" />,
      skills: ["Java", "Python", "SQL", "HTML", "CSS"]
    },
    {
      title: "Databases",
      icon: <Database className="text-brand-red w-6 h-6 group-hover:scale-110 transition-transform duration-300" />,
      skills: ["MySQL", "MongoDB"]
    },
    {
      title: "Operating Systems",
      icon: <Terminal className="text-brand-red w-6 h-6 group-hover:scale-110 transition-transform duration-300" />,
      skills: ["Windows", "Linux"]
    },
    {
      title: "Tools & Technologies",
      icon: <Laptop className="text-brand-red w-6 h-6 group-hover:scale-110 transition-transform duration-300" />,
      skills: ["Git", "GitHub", "Jira", "Figma", "TestComplete", "Odoo", "Microsoft Office Suite"]
    }
  ];

  return (
    <section id="skills" className="relative w-full bg-[#060606] bg-[linear-gradient(to_right,rgba(255,255,255,0.012)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.012)_1px,transparent_1px)] bg-[size:4rem_4rem] py-32 px-6 md:px-12 overflow-hidden">
      {/* Background Glowing Ambient Orbs */}
      <div className="absolute top-1/4 left-0 w-[450px] h-[450px] bg-brand-red/10 rounded-full blur-[130px] pointer-events-none animate-drift" />
      <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] bg-brand-red/5 rounded-full blur-[130px] pointer-events-none animate-drift [animation-delay:-6s]" />

      {/* Decorative Technical Coordinates / Brackets */}
      <div className="absolute top-16 left-12 font-mono text-[10px] text-white/10 uppercase tracking-[0.2em] pointer-events-none select-none hidden lg:block">
        CORE.SYS // STACK.LOADED
      </div>
      <div className="absolute bottom-16 right-12 font-mono text-[10px] text-white/10 uppercase tracking-[0.2em] pointer-events-none select-none hidden lg:block">
        INFRA.MODULE // SECURE.AES-256
      </div>

      {/* Giant Background Typography Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none opacity-[0.02] text-[15vw] font-display font-black text-white uppercase tracking-wider z-0 text-center leading-none w-full">
        ABILITIES
      </div>

      <div className="max-w-[1440px] mx-auto w-full relative z-10 px-0 md:px-8">
        {/* Section Title */}
        <div className="text-left mb-24 max-w-xl">
          <span className="text-brand-red text-xs uppercase tracking-[0.25em] font-mono block mb-4">
            Abilities & Tech Stack
          </span>
          <h2 className="font-display font-bold text-4xl md:text-6xl text-white tracking-tight leading-none uppercase">
            Technical Stack
          </h2>
          <div className="w-16 h-1 bg-brand-red mt-6 rounded" />
          <p className="mt-6 text-white/50 text-sm md:text-base font-light leading-relaxed">
            A comprehensive showcase of my programming expertise, database management experience, and professional tools.
          </p>
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, type: 'spring', stiffness: 50, delay: idx * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-card border border-white/5 rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden group hover:border-brand-red/50 hover:shadow-[0_0_50px_rgba(255,42,42,0.15)] transition-all duration-500"
            >
              {/* Decorative side accent lines inside cards */}
              <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-brand-red/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-0 right-0 w-[1.5px] h-20 bg-gradient-to-b from-transparent to-brand-red/35 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Card Hover Radial Glow */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,42,42,0.05),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              <div className="flex items-center gap-5 mb-8 relative z-10">
                {/* Glowing Icon Container */}
                <div className="w-14 h-14 rounded-2xl bg-neutral-900/50 flex items-center justify-center border border-neutral-800 group-hover:border-brand-red/50 group-hover:bg-brand-red/10 group-hover:shadow-[0_0_20px_rgba(255,42,42,0.2)] transition-all duration-500">
                  {category.icon}
                </div>
                <h3 className="font-display font-bold text-xl text-white tracking-wide uppercase">
                  {category.title}
                </h3>
              </div>

              {/* Badges Flow */}
              <div className="flex flex-wrap gap-3 relative z-10">
                {category.skills.map((skill, sIdx) => (
                  <motion.span
                    key={sIdx}
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: (idx * 0.1) + (sIdx * 0.05) }}
                    whileHover={{ 
                      scale: 1.08, 
                      backgroundColor: '#FF2A2A', 
                      borderColor: '#FF2A2A', 
                      color: '#ffffff',
                      boxShadow: '0 0 15px rgba(255, 42, 42, 0.4)'
                    }}
                    className="px-4 py-2 text-xs font-mono uppercase tracking-widest bg-neutral-950/60 border border-neutral-900 text-white/70 rounded-full transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Wave Separator to Red Projects section */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[60px] text-brand-red fill-current">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,55.05,15.75,83.55,21.67,163.63,38.31,243.68,52.3,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  );
};

export default Skills;
