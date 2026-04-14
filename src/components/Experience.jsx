import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      company: "TechNexus Solutions",
      role: "Full Stack Developer",
      duration: "Dec 2024 - Present",
      description: "Spearheaded the development of a cloud-based CRM tool using React and Node.js. Optimized database queries in PostgreSQL resulting in 40% faster load times.",
      skills: ["React", "Express", "PostgreSQL", "Tailwind"]
    },
    {
      company: "Innovate AI",
      role: "Junior Software Engineer",
      duration: "Apr 2024 - Nov 2024",
      description: "Collaborated on building interactive dashboards for AI analytics. Implemented automated testing with Jest and integrated Third-party APIs.",
      skills: ["JavaScript", "HTML/CSS", "Node.js", "Docker"]
    }
  ];

  return (
    <section id="experience" className="py-24 px-4 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">Professional Experience</h2>
          <p className="text-slate-600 dark:text-slate-400">2 years of professional growth and delivery.</p>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mt-4"></div>
        </motion.div>

        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-4 md:ml-0 pl-8 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              <div className="absolute -left-[41px] top-0 w-5 h-5 rounded-full border-4 border-white dark:border-slate-900 bg-blue-600"></div>
              <div className="mb-1 text-sm font-semibold text-blue-600">{exp.duration}</div>
              <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
              <div className="text-slate-500 font-medium mb-4">{exp.company}</div>
              <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-2xl leading-relaxed">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {exp.skills.map(skill => (
                  <span key={skill} className="px-3 py-1 bg-white dark:bg-slate-800 text-xs font-medium rounded-full border border-slate-200 dark:border-slate-700">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
