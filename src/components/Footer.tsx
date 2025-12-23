import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-stone-950 text-stone-100 py-12 border-t border-stone-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <h3 className="text-2xl font-bold font-display tracking-tighter mb-2">ORNAVA</h3>
            <p className="text-stone-400 text-sm">Crafting digital experiences that matter.</p>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="text-stone-400 hover:text-white transition-colors">Twitter</a>
            <a href="#" className="text-stone-400 hover:text-white transition-colors">Instagram</a>
            <a href="#" className="text-stone-400 hover:text-white transition-colors">LinkedIn</a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-stone-900 text-center text-xs text-stone-500">
          © {new Date().getFullYear()} Ornava Web Studios. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
