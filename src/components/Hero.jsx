import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github, Linkedin, ChevronDown, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden pt-20 px-6">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary-600/20 blur-[120px] rounded-full animate-float"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent-pink/10 blur-[120px] rounded-full animate-float" style={{ animationDelay: '2s' }}></div>

      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-[1.2fr,0.8fr] gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 text-primary-600 dark:text-primary-400 text-sm font-bold mb-8 border border-primary-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
            </span>
            Available for New Projects
          </div>

          <h1 className="text-6xl md:text-[4.5rem] font-display font-black leading-[1.05] tracking-tight mb-8">
            Crafting Scalable Digital Experiences
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-pink decoration-primary-500/40 underline underline-offset-[12px] decoration-4">
              with Elegance.
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 mb-10 max-w-2xl leading-relaxed font-medium">
            Full Stack Developer — Turning complex ideas into simple, scalable web solutions.
          </p>

          <div className="flex flex-wrap gap-6 items-center">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg"
            >
              See My Works
            </motion.a>

            <motion.a
              href="/resume.pdf"
              download="John_Doe_CV.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-2xl font-bold flex items-center gap-2 border border-slate-200 dark:border-slate-700 hover:border-primary-500 transition-all shadow-lg shadow-black/5"
            >
              Download CV <Download size={20} className="text-primary-500" />
            </motion.a>

            <div className="flex gap-4">
              <a href="#" className="w-14 h-14 rounded-2xl advanced-glass flex items-center justify-center text-slate-500 hover:text-primary-500 transition-all border border-slate-200 dark:border-slate-800 hover:border-primary-500/40 shadow-sm">
                <Github size={24} />
              </a>
              <a href="https://www.linkedin.com/in/sonali-pardhi-944489129" className="w-14 h-14 rounded-2xl advanced-glass flex items-center justify-center text-slate-500 hover:text-primary-500 transition-all border border-slate-200 dark:border-slate-800 hover:border-primary-500/40 shadow-sm">
                <Linkedin size={24} />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 w-full aspect-square rounded-[3rem] overflow-hidden shadow-[0_40px_100px_-15px_rgba(0,0,0,0.3)] ring-1 ring-white/20">
            <img
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop&q=80"
              alt="Design Profile"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent flex items-end p-8">
              <div className="glass p-6 rounded-2xl w-full border border-white/10">
                <p className="text-white/60 text-xs font-bold uppercase tracking-widest mb-1">CURRENTLY AT</p>
                <p className="text-white text-lg font-bold"> Full Stack Developer @ Leadows Technologies Pvt. Ltd

                </p>
              </div>
            </div>
          </div>
          <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent-green blur-[60px] opacity-40"></div>
          <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary-600 blur-[60px] opacity-40"></div>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400"
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

export default Hero;
