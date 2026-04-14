import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Calendar, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="advanced-glass p-12 md:p-20 border border-slate-200 dark:border-slate-800 text-center relative overflow-hidden"
        >
          {/* Decorative background element */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary-500/10 blur-[100px] rounded-full"></div>

          <span className="text-primary-600 font-bold tracking-widest uppercase text-xs mb-6 block relative z-10">Connect</span>
          <h2 className="text-3xl md:text-6xl font-display font-black mb-10 tracking-tight relative z-10">Let’s build something <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-pink">great together</span></h2>

          <div className="grid md:grid-cols-2 gap-10 text-left relative z-10">
            <div className="space-y-8">
              <a
                href="mailto:hello@johndoe.com"
                className="group flex items-center gap-5 p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 hover:border-primary-500/40 transition-all shadow-sm"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-600 flex items-center justify-center text-white shadow-xl shadow-primary-500/20 group-hover:rotate-6 transition-transform">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Email Me</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">sonalipardhi53@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-5 p-6 rounded-3xl bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Location</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">Nagpur</p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <a
                href="https://www.linkedin.com/in/sonali-pardhi-944489129"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-5 p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 hover:border-primary-500/40 transition-all shadow-sm"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all">
                  <Linkedin size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Professional</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">linkedin.com/sonali</p>
                </div>
              </a>

              <a
                href="https://github.com/sonali-pardhi"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-5 p-6 rounded-3xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 hover:border-primary-500/40 transition-all shadow-sm"
              >
                <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-900 dark:text-white group-hover:bg-slate-900 dark:group-hover:bg-white dark:group-hover:text-black transition-all">
                  <Github size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Codebase</p>
                  <p className="text-lg font-bold text-slate-900 dark:text-white">github.com/sonali</p>
                </div>
              </a>
            </div>
          </div>

          <div className="mt-16 flex justify-center">
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-primary-600 text-white rounded-2xl font-bold shadow-xl shadow-primary-500/20 hover:bg-primary-700 transition-all"
            >
              <Calendar size={20} /> Schedule a Call
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
