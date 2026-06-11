import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';

const Certifications = () => {
  const certs = [
    {
      title: "Microsoft Certified: Azure Data Fundamentals (DP-900)",
      issuer: "Microsoft",
      link: "https://drive.google.com/file/d/1Z-b_6NygarfNZ56LXU-NtErj6HYfQXaI/view?usp=drive_link",
      borderColor: "hover:border-brand-red",
      glowColor: "group-hover:shadow-[0_0_40px_rgba(30,144,255,0.1)]"
    },
    {
      title: "Web Development Training Certificate",
      issuer: "Teachnook",
      link: "https://drive.google.com/file/d/18NZt00SyR62WBpUwT9jscNOiYPTpBqUT/view?usp=drive_link",
      borderColor: "hover:border-brand-red",
      glowColor: "group-hover:shadow-[0_0_40px_rgba(255,42,42,0.1)]"
    }
  ];

  return (
    <section id="certifications" className="relative w-full bg-white py-36 px-6 md:px-12 overflow-hidden text-neutral-900">
      {/* Background Ambient Glows */}
      <div className="absolute top-10 left-1/4 w-[450px] h-[450px] bg-brand-red/5 rounded-full blur-[130px] pointer-events-none animate-drift" />

      {/* Giant Background Typography Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none opacity-[0.02] text-[15vw] font-display font-black text-neutral-900 uppercase tracking-wider z-0 text-center leading-none w-full">
        BADGES
      </div>

      <div className="max-w-[1440px] mx-auto w-full relative z-10 px-0 md:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-24 relative z-10">
          <div>
            <span className="text-brand-red text-xs uppercase tracking-[0.25em] font-mono block mb-4 font-extrabold">
              Credentials & Achievements
            </span>
            <h2 className="font-display font-bold text-4xl md:text-6xl text-neutral-900 tracking-tight leading-none uppercase">
              Certifications
            </h2>
            <div className="w-16 h-1 bg-brand-red mt-6 rounded" />
          </div>

          {/* Interactive Stats Dashboard Counter */}
          <div className="flex gap-8 bg-neutral-50 border border-neutral-200 backdrop-blur-md rounded-2xl p-4 md:px-6 shadow-sm">
            <div className="flex flex-col text-left">
              <span className="font-display font-black text-2xl text-brand-red leading-none">02+</span>
              <span className="text-[9px] tracking-wider uppercase text-neutral-500 mt-1 font-mono">Specializations</span>
            </div>
            <div className="w-[1px] bg-neutral-200" />
            <div className="flex flex-col text-left">
              <span className="font-display font-black text-2xl text-emerald-600 leading-none">100%</span>
              <span className="text-[9px] tracking-wider uppercase text-neutral-500 mt-1 font-mono">Verifiable</span>
            </div>
          </div>
        </div>

        {/* Certs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          {certs.map((cert, idx) => (
            <motion.a
              key={idx}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, type: 'spring', stiffness: 50, delay: idx * 0.15 }}
              whileHover={{ 
                y: -8,
                rotateX: idx === 0 ? 2 : -2,
                rotateY: idx === 0 ? -3 : 3
              }}
              className="block bg-white rounded-[2rem] p-8 md:p-10 border border-neutral-200 shadow-md relative overflow-hidden group transition-all duration-500 hover:border-brand-red/50 hover:shadow-[0_15px_35px_rgba(0,0,0,0.05)]"
              style={{ perspective: 1000 }}
            >
              {/* Decorative side accent lines inside cards */}
              <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-brand-red/35 to-transparent" />

              {/* Card Radial Highlight */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,42,42,0.02),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
                <div className="flex items-center gap-5">
                  {/* Glowing Award Emblem */}
                  <div className="w-16 h-16 rounded-2xl bg-neutral-50 flex items-center justify-center border border-neutral-200 group-hover:border-brand-red/50 group-hover:bg-brand-red/5 transition-all duration-500 shrink-0">
                    <Award className="w-8 h-8 text-brand-red group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  
                  <div className="text-left">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-neutral-400 font-mono">
                        {cert.issuer}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[8px] tracking-widest font-mono text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded-full uppercase">
                        <ShieldCheck size={8} className="animate-pulse" /> Verified
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg md:text-xl text-neutral-800 tracking-wide leading-tight group-hover:text-brand-red transition-colors duration-300">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                {/* Interactive Action Button */}
                <div className="flex items-center gap-2.5 px-5 py-3 rounded-full border border-neutral-200 bg-neutral-50 text-xs font-mono text-neutral-600 uppercase tracking-widest group-hover:bg-brand-red group-hover:border-brand-red group-hover:text-white group-hover:shadow-[0_0_20px_rgba(255,42,42,0.2)] transition-all duration-300 shrink-0 self-start lg:self-auto cursor-pointer">
                  <span>View</span>
                  <ExternalLink size={12} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Bottom Wave Divider to transition to black Contact section */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="relative block w-full h-[40px] md:h-[60px] text-[#060606] fill-current"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,55.05,15.75,83.55,21.67,163.63,38.31,243.68,52.3,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  );
};

export default Certifications;
