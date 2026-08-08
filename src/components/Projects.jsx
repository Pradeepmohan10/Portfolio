import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const Projects = () => {
  const projectsList = [
    {
      title: "BlinkIT Sales Analytics Dashboard",
      category: "Sales & Retail Analytics",
      //desc: "Designed an interactive Power BI dashboard analyzing sales performance, outlet structures, locations, and item visibility parameters. Analyzed sales performance using MySQL queries and developed an interactive Power BI dashboard to track sales, outlet performance, product categories, customer ratings, and key business KPIs for data-driven decision-making.",
      desc: "Analyzed retail sales data using Python, Pandas, MySQL, and Excel, performing data cleaning, transformation, EDA, and SQL-based sales analysis. Built an interactive Power BI dashboard with KPIs to evaluate sales, outlet performance, product categories, and customer ratings.",
      stack: ["Python", "MySQL", "Excel", "Power BI"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
      link: "https://github.com/Pradeepmohan10/BlinkIT_Sales_Analytics"
    },
    {
      title: "Netflix Content Analytics Dashboard",
      category: "Data Analytics & BI",
      //desc: "Created a visual catalog trends dashboard capturing content distribution, genre growth, and international viewership. Prepared structured data with Pandas, then built visual models with custom DAX in Power BI.",
      desc: "Analyzed 8,800+ Netflix titles using Python, Pandas, SQL, and EDA to identify content trends, genres, ratings, and growth patterns. Developed an interactive Power BI dashboard with DAX-based KPIs to visualize content distribution and support data-driven insights.",
      stack: ["Python", "Pandas", "DAX", "Power BI"],
      image: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=600&q=80",
      link: "https://github.com/Pradeepmohan10/Netflix_content_analysis"
    },
    {
      title: "Customer Churn Prediction",
      category: "Machine Learning & AI",
      //desc: "Developed an end-to-end predictive classification pipeline to identify customer retention risks. Built ML models using Scikit-learn and XGBoost, and deployed a Streamlit dashboard for real-time predictions.",
      desc: "Developed a telecom customer churn classification model using Python, Pandas, Scikit-learn, and XGBoost, applying data preprocessing, feature engineering and model evaluation. Deployed the trained model as an interactive Streamlit application for real-time churn prediction.",
      stack: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Streamlit"],
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",
      link: "https://github.com/Pradeepmohan10/Customer_Churn_Prediction",
      demo: "https://customer-churn-prediction-pradeep.streamlit.app/"
    },
    {
      title: "Secure Voting System",
      category: "Computer Vision & Security",
      desc: "Developed a secure voting system with multi-factor authentication using facial recognition and email-based OTP verification. Implemented OpenCV face detection to verify identity and SMTP for secure code delivery.",
      stack: ["Python", "OpenCV", "SMTP"],
      image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=600&q=80",
      link: "https://github.com/Pradeepmohan10"
    },
    {
      title: "Handwritten Digit Recognition",
      category: "Deep Learning & Classification",
      desc: "Built a CNN-based handwritten digit classifier using the MNIST dataset with 98.6% accuracy. Compared CNN, SVM, and Decision Tree performance to evaluate and optimize model training time.",
      stack: ["Python", "CNN", "TensorFlow"],
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
      link: "https://github.com/Pradeepmohan10"
    },
    {
      title: "Hospital Management System",
      category: "Web App & Database Management",
      desc: "Designed and implemented a secure web database interface to manage patient records, appointments, and billing. Built role-based access levels for patients, doctors, and admins.",
      stack: ["HTML", "CSS", "JavaScript", "SQL", "MongoDB"],
      image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=600&q=80",
      link: "https://github.com/Pradeepmohan10"
    }
  ];

  return (
    <section id="projects" className="relative w-full bg-brand-red py-36 px-6 md:px-12 overflow-hidden">
      {/* Background Glowing Ambient Orbs */}
      <div className="absolute top-1/3 right-0 w-[450px] h-[450px] bg-black/10 rounded-full blur-[130px] pointer-events-none animate-drift" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-white/5 rounded-full blur-[130px] pointer-events-none animate-drift [animation-delay:-10s]" />

      {/* Giant Background Typography Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none opacity-[0.05] text-[15vw] font-display font-black text-black uppercase tracking-wider z-0 text-center leading-none w-full">
        WORK
      </div>

      <div className="max-w-[1440px] mx-auto w-full relative z-10 px-0 md:px-8">
        {/* Section Heading */}
        <div className="text-left mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-black text-xs uppercase tracking-[0.25em] font-mono block mb-4 font-extrabold">
              Selected Projects
            </span>
            <h2 className="font-display font-bold text-4xl md:text-6xl text-white tracking-tight leading-none uppercase">
              Aesthetics in Code
            </h2>
            <div className="w-16 h-1 bg-black mt-6 rounded" />
          </div>
          <p className="text-white/80 text-sm max-w-sm font-light leading-relaxed">
            A showcase of data systems, deep learning structures, and full-stack solutions built with performance and clean code design.
          </p>
        </div>

        {/* Projects Horizontal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
          {projectsList.map((project, idx) => {
            return (
              <motion.div
                key={idx}
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                onClick={() => window.open(project.link, "_blank", "noopener,noreferrer")}
                className="bg-black/35 backdrop-blur-md rounded-[2.5rem] p-6 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden group hover:border-white/30 hover:shadow-[0_25px_60px_rgba(0,0,0,0.4)] flex flex-col justify-between transition-all duration-500 cursor-pointer"
              >
                {/* Decorative border line */}
                <div className="absolute top-0 left-0 w-full h-[1.5px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                <div className="flex flex-col h-full justify-between">
                  {/* Image frame */}
                  <div className="overflow-hidden rounded-2xl border border-white/5 bg-black/50 aspect-[16/10] relative group-hover:border-white/20 transition-all duration-500">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale contrast-125 brightness-75 transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-95"
                      loading="lazy"
                    />

                    {/* Hover Red Overlay */}
                    <div className="absolute inset-0 bg-brand-red/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
                  </div>

                  {/* Narrative details */}
                  <div className="flex flex-col justify-between flex-grow text-left pt-6">
                    <div className="flex-grow">
                      <span className="text-[10px] tracking-[0.25em] uppercase font-bold text-neutral-300 block mb-2 font-mono">
                        {project.category}
                      </span>
                      <h3 className="font-display font-bold text-xl md:text-2xl text-white tracking-wide group-hover:text-neutral-200 transition-colors duration-300 leading-snug uppercase">
                        {project.title}
                      </h3>
                      <p className="text-sm text-white/70 leading-relaxed font-light mt-3 mb-6">
                        {project.desc}
                      </p>
                    </div>

                    {/* Footer tag details */}
                    <div className="flex items-end justify-between gap-4 pt-6 border-t border-white/10 mt-auto">
                      <div className="flex flex-wrap gap-2 max-w-[55%] md:max-w-[65%]">
                        {project.stack.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-3.5 py-1.5 text-[10px] uppercase font-mono tracking-widest bg-black/40 border border-white/10 text-white/70 rounded-full group-hover:border-white/20 group-hover:text-white transition-colors duration-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Interactive slide-up clicker */}
                      <div className="flex items-center gap-2.5 flex-shrink-0">
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3.5 py-2 text-[10px] uppercase font-mono tracking-widest font-bold bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full hover:bg-emerald-500 hover:text-black hover:border-emerald-500 transition-all duration-300 flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.1)]"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                            Demo
                          </a>
                        )}
                        <div className="w-10 h-10 rounded-full border border-white/10 bg-black/40 flex items-center justify-center text-white/70 group-hover:bg-white group-hover:border-white group-hover:text-black group-hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] transition-all duration-300">
                          <ArrowUpRight size={16} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom Wave Separator to White Certifications section */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-20">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[60px] text-white fill-current">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,55.05,15.75,83.55,21.67,163.63,38.31,243.68,52.3,321.39,56.44Z" />
        </svg>
      </div>
    </section>
  );
};

export default Projects;
