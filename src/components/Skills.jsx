import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const stack = [
    { name: "React / TypeScript / JavaScript", level: "95%", color: "bg-primary-500", icon: "💎" },
    { name: "Node.js / Express", level: "90%", color: "bg-accent-green", icon: "🚀" },
    { name: " MongoDB / PostgreSQL / MYSQL", level: "85%", color: "bg-accent-blue", icon: "💾" },
    { name: "UI Design / CSS", level: "92%", color: "bg-accent-pink", icon: "🎨" },
  ];

  const tools = ["React Js", "Node.js", " Express", "JavaScript", "TypeScript", "Golang", "Postman", "Git", "  MongoDB", "MySQL", "PostgreSQL"];

  return (
    <section id="skills" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary-600 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Abilities</span>
            <h2 className="section-title">Technical Skills</h2>
            <p className="text-slate-500 dark:text-slate-400 text-xl font-medium mb-10 leading-relaxed">
              I build end-to-end web applications, combining powerful backend systems with clean, user-friendly interfaces
            </p>

            <div className="flex flex-wrap gap-3">
              {tools.map((t, i) => (
                <span key={i} className="px-5 py-2.5 rounded-2xl advanced-glass text-sm font-bold border border-slate-200 dark:border-slate-800 hover:border-primary-500/40 transition-all cursor-default">
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="space-y-8">
            {stack.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-3xl advanced-glass border border-slate-200 dark:border-slate-800 hover:border-primary-500/40 transition-all shadow-sm hover:shadow-xl hover:shadow-primary-500/5"
              >
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <h3 className="font-bold text-lg">{item.name}</h3>
                  </div>
                  <span className="text-sm font-black text-slate-400 group-hover:text-primary-500 transition-colors uppercase tracking-widest">{item.level}</span>
                </div>
                <div className="h-2 w-full bg-slate-100 dark:bg-slate-800/50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: item.level }}
                    transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
                    className={`h-full ${item.color} shadow-[0_0_15px_rgba(139,92,246,0.3)]`}
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
