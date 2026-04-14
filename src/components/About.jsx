import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[0.8fr,1.2fr] gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-accent-pink/20 blur-[80px]"></div>
            <div className="relative z-10 rounded-[3rem] overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl skew-y-3">
              <img
                src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80"
                alt="Portrait"
                className="w-full h-[500px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 advanced-glass p-6 text-center border shadow-xl">
              <p className="text-3xl font-black text-primary-600">2 <span className="text-sm font-bold text-slate-400 uppercase tracking-widest">Years</span></p>
              <p className="text-xs font-extrabold text-slate-500 uppercase tracking-tighter">Experience</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <span className="text-primary-600 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">The Philosopy</span>
            <h2 className="section-title">Driven by Design<br />Powered by Code.</h2>
            <div className="space-y-6 text-xl text-slate-500 dark:text-slate-400 font-medium leading-relaxed mt-10">
              <p>
                Full Stack Developer with 2 years of experience, building complete web applications by handling both frontend and backend with a focus on performance and user experience.
              </p>
              <p>

              </p>
            </div>

            <div className="grid grid-cols-2 gap-10 mt-12">
              <div>
                <p className="text-4xl font-black text-slate-900 dark:text-white mb-2">Fast Apps</p>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                  Optimized Performance
                </p>
              </div>
              <div>
                <p className="text-4xl font-black text-slate-900 dark:text-white mb-2">Clean Code</p>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
                  Scalable & Maintainable
                </p>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
