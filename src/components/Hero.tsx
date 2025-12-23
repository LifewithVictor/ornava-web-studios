import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-stone-50 dark:bg-stone-950 -z-20" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-stone-100/30 dark:bg-stone-900/10 blur-3xl -z-10 rounded-full transform translate-x-1/4" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-stone-100 dark:bg-stone-900/50 text-stone-800 dark:text-stone-200 text-sm font-medium mb-6">
              Ornava Web Studios
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-display font-bold tracking-tight text-stone-950 dark:text-white mb-8 leading-tight"
          >
            We craft digital <br />
            <span className="text-stone-600 dark:text-stone-500">masterpieces.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
            className="text-lg md:text-xl text-stone-700 dark:text-stone-300 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            A minimalist web agency dedicated to building sleek, high-performance websites that elevate your brand identity.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#work"
              className="group px-8 py-4 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-950 rounded-full font-medium transition-all hover:scale-105 flex items-center gap-2"
            >
              View Our Work
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-stone-100 rounded-full font-medium hover:bg-stone-50 dark:hover:bg-stone-900/50 transition-colors"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
