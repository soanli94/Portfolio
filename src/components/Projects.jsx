import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Neura - AI Workspace",
      type: "SaaS Product",
      description: "Generative AI platform with real-time editing and multi-modal capabilities.",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80",
      tags: ["Next.js", "Python", "Redis"],
      color: "bg-primary-500"
    },
    {
      title: "Crypflow",
      type: "DeFi Dashboard",
      description: "Institutional-grade crypto asset management dashboard with real-time analytics.",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=1200&auto=format&fit=crop&q=80",
      tags: ["React", "Web3.js", "D3.js"],
      color: "bg-accent-green"
    },
    {
      title: "Elysium eCommerce",
      type: "Boutique Experience",
      description: "High-end jewelry store with immersive 3D product previews and global logistics.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&auto=format&fit=crop&q=80",
      tags: ["Three.js", "Node.js", "Stripe"],
      color: "bg-accent-pink"
    },
    {
      title: "Vocalize App",
      type: "Marketing Tool",
      description: "Voice-driven campaign management system with real-time audio analytics and reporting.",
      image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=1200&auto=format&fit=crop&q=80",
      tags: ["React", "Tailwind", "Vite"],
      color: "bg-primary-500"
    },
    {
      title: "Pocketzza",
      type: "Consumer App",
      description: "Smart food delivery application with local pizza tracking and franchise management.",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1200&auto=format&fit=crop&q=80",
      tags: ["JavaScript", "HTML", "CSS"],
      color: "bg-accent-green"
    },
    {
      title: "Campaign Manager Pro",
      type: "Enterpise CRM",
      description: "Advanced dashboard for multi-channel marketing campaigns and team collaboration.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&auto=format&fit=crop&q=80",
      tags: ["React", "Node.js", "Go"],
      color: "bg-accent-blue"
    }
  ];

  return (
    <section id="projects" className="py-32 px-6 bg-slate-50 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-primary-600 font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Case Studies</span>
            <h2 className="section-title">Selected Works.</h2>
          </motion.div>
          
          <motion.button 
            whileHover={{ x: 10 }}
            className="flex items-center gap-2 font-bold text-slate-500 group"
          >
            View All Projects <ArrowRight size={20} className="text-primary-500" />
          </motion.button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group advanced-glass p-4 border border-slate-200 dark:border-slate-800 hover:border-primary-500/20 shadow-xl overflow-hidden"
            >
              <div className="relative h-72 rounded-[1.5rem] overflow-hidden mb-8">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                  <div className="w-10 h-10 rounded-full glass border border-white/20 flex items-center justify-center text-white cursor-pointer hover:bg-white hover:text-black transition-colors">
                    <Github size={18} />
                  </div>
                  <div className="w-10 h-10 rounded-full glass border border-white/20 flex items-center justify-center text-white cursor-pointer hover:bg-white hover:text-black transition-colors">
                    <ExternalLink size={18} />
                  </div>
                </div>
              </div>
              
              <div className="px-4 pb-6">
                <div className="flex items-center gap-3 mb-4">
                  {project.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] uppercase font-black tracking-widest text-slate-400 dark:text-slate-500 px-2 py-1 border border-slate-200 dark:border-slate-800 rounded">{tag}</span>
                  ))}
                </div>
                <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-primary-500 transition-colors uppercase tracking-tight">{project.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 font-medium mb-6 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex items-center gap-2 text-sm font-black text-primary-500 group-hover:gap-4 transition-all uppercase tracking-widest">
                  View Detail <ArrowRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
