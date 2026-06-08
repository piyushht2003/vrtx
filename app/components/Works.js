"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const projects = [
  { id: "01", title: "Tamashii", category: "E-Commerce", color: "bg-zinc-800" },
  { id: "02", title: "Cantina Beato Bartolomeo", category: "Brand Identity", color: "bg-zinc-900" },
  { id: "03", title: "Neon Genesis", category: "Web App", color: "bg-zinc-800" },
  { id: "04", title: "Aura Architecture", category: "Corporate", color: "bg-zinc-900" },
];

export default function Works() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="works" className="min-h-screen py-32 bg-black relative flex items-center">
      <div className="container mx-auto px-6 md:px-12 w-full">
        <div className="mb-20 flex justify-between items-end border-b border-white/20 pb-8">
          <h2 className="text-4xl md:text-6xl font-heading font-light">Featured Works</h2>
          <span className="hidden md:block text-sm uppercase tracking-[0.2em] text-white/50">02 — Selected Projects</span>
        </div>

        <div className="flex flex-col">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: idx * 0.1 }}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative border-b border-white/10 py-12 md:py-16 flex flex-col md:flex-row justify-between items-start md:items-center cursor-pointer overflow-hidden"
            >
              {/* Background Glow on Hover */}
              <div 
                className={`absolute inset-0 bg-gradient-to-r from-neon-blue/0 via-neon-blue/5 to-neon-pink/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}
              />

              <div className="flex items-start gap-8 md:gap-16 z-10">
                <span className="text-xl font-heading text-white/30 group-hover:text-neon-blue transition-colors duration-500">
                  {project.id}
                </span>
                <h3 className="text-4xl md:text-7xl font-light tracking-tight group-hover:pl-4 transition-all duration-500 ease-out">
                  {project.title}
                </h3>
              </div>
              
              <div className="mt-6 md:mt-0 z-10 pl-16 md:pl-0">
                <span className="text-sm md:text-base uppercase tracking-widest text-white/50 border border-white/20 rounded-full px-6 py-2 group-hover:border-neon-pink group-hover:text-white transition-colors duration-500">
                  {project.category}
                </span>
              </div>

              {/* Hover Image Reveal (Abstract placeholder for actual image) */}
              <motion.div 
                className="hidden md:block absolute right-1/4 w-[400px] h-[250px] pointer-events-none rounded-xl overflow-hidden z-0"
                initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                animate={{ 
                  opacity: hoveredIndex === idx ? 1 : 0, 
                  scale: hoveredIndex === idx ? 1 : 0.8,
                  rotate: hoveredIndex === idx ? 0 : -5
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <div className={`w-full h-full ${project.color} flex items-center justify-center`}>
                  <div className="w-full h-full opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
