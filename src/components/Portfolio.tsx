import React, { useEffect, useRef } from 'react';
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from '../data/mockData';
import { ArrowUpRight } from 'lucide-react';

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export const Portfolio = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title Animation
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      });

      // Cards Stagger Animation
      gsap.from(cardsRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={sectionRef} className="py-24 bg-white dark:bg-stone-950 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-xl">
            <h2 ref={titleRef} className="text-4xl md:text-5xl font-display font-bold text-stone-900 dark:text-white mb-6">
              Selected Works
            </h2>
            <p className="text-stone-600 dark:text-stone-400 text-lg">
              A curated collection of our most recent digital experiences.
            </p>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-stone-900 dark:text-stone-100 font-medium hover:text-stone-600 dark:hover:text-stone-400 transition-colors mt-6 md:mt-0">
            View All Projects <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              ref={el => { cardsRef.current[index] = el; }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-6">
                <div className="absolute inset-0 bg-stone-900/10 group-hover:bg-stone-900/0 transition-colors z-10" />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-sm font-medium text-stone-500 dark:text-stone-400 mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-2xl font-bold text-stone-900 dark:text-white mb-2 group-hover:text-stone-600 dark:group-hover:text-stone-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-stone-600 dark:text-stone-400 line-clamp-2">
                    {project.description}
                  </p>
                </div>
                <div className="p-2 rounded-full border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-stone-100 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
           <a href="#" className="inline-flex items-center gap-2 text-stone-900 dark:text-stone-100 font-medium hover:text-stone-600 dark:hover:text-stone-400 transition-colors">
            View All Projects <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
};
