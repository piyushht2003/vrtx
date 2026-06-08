"use client";

import { motion } from "framer-motion";

const AnimatedWord = ({ word, className }) => (
  <motion.span
    variants={{
      hidden: { opacity: 0, scale: 0.5, y: 20 },
      visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 15 } }
    }}
    className={`inline-block mr-[0.3em] ${className || ""}`}
  >
    {word}
  </motion.span>
);

const AnimatedText = ({ text, className }) => {
  const words = typeof text === "string" ? text.split(" ") : [];
  return (
    <span className={`inline-flex flex-wrap ${className || ""}`}>
      {words.map((word, i) => (
        <AnimatedWord key={i} word={word} />
      ))}
    </span>
  );
};

const services = [
  {
    category: "DESIGN",
    items: ["Brand Identity", "UI/UX Design", "Web Design", "Art Direction", "Prototyping", "3D Motion"]
  },
  {
    category: "DEV",
    items: ["Front-End Development", "Creative Coding", "WebGL / Three.js", "E-Commerce Systems", "CMS Integration"]
  },
  {
    category: "DIGITAL",
    items: ["SEO Optimization", "Performance Marketing", "Social Media Strategy", "Copywriting", "Analytics"]
  }
];

export default function Services() {
  return (
    <section className="min-h-screen py-32 bg-zinc-950 border-y border-white/5 relative z-10 flex items-center">
      <div className="container mx-auto px-6 md:px-12 w-full">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.05 } } }}
          className="mb-20"
        >
          <div className="text-sm uppercase tracking-[0.2em] text-white/50 block mb-6">
            <AnimatedText text="03 — Our Capabilities" />
          </div>
          <h2 className="text-4xl md:text-6xl font-heading font-light flex flex-wrap">
            <AnimatedText text="What we do" />
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={service.category}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={{ 
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: idx * 0.1, duration: 0.8, ease: "easeOut" } } 
              }}
              className="flex flex-col gap-8"
            >
              <h3 className="text-3xl font-heading font-bold tracking-widest text-transparent flex flex-wrap" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.8)" }}>
                <AnimatedText text={service.category} />
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {service.items.map((item, itemIdx) => (
                  <motion.div
                    key={item}
                    variants={{
                      hidden: { opacity: 0, scale: 0.5, y: 20 },
                      visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 15 } }
                    }}
                    className="border border-white/10 rounded-full px-5 py-2 text-sm text-white/70 hover:bg-white hover:text-black hover:border-white transition-colors duration-300 cursor-default"
                  >
                    {item}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
