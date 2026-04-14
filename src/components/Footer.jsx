import React from 'react';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
          Portfolio.
        </p>
        <p className="text-slate-500 dark:text-slate-400 mb-6">
          © {new Date().getFullYear()} Sonali Pardhi. Built with React.
        </p>
        <div className="flex justify-center gap-8">
          <a href="#" className="text-sm text-slate-500 hover:text-blue-600">Home</a>
          <a href="#about" className="text-sm text-slate-500 hover:text-blue-600">About</a>
          <a href="#projects" className="text-sm text-slate-500 hover:text-blue-600">Projects</a>
          <a href="#contact" className="text-sm text-slate-500 hover:text-blue-600">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
