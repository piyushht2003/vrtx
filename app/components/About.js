"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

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

export default function About() {
  const text1 = "We are VRTX. A creative digital agency crafting".split(" ");
  const text2 = "web experiences, bold brand identities, and structural digital growth.".split(" ");
  const pText = "Based in Italy, operating globally. We merge structural design with fluid motion.".split(" ");

  return (
    <section id="studio" className="min-h-screen py-32 relative z-10 bg-black flex items-center">
      <div className="container mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 font-heading text-sm uppercase tracking-[0.2em] text-white/50">
            <p>01 — The Studio</p>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 flex flex-col gap-12">
            <motion.h2 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={{
                visible: {
                  transition: { staggerChildren: 0.05 }
                }
              }}
              className="text-3xl md:text-5xl lg:text-6xl font-light leading-tight flex flex-wrap"
            >
              {text1.map((word, i) => (
                <AnimatedWord key={i} word={word} />
              ))}
              <AnimatedWord word="premium" className="text-neon-blue italic" />
              {text2.map((word, i) => (
                <AnimatedWord key={i + 100} word={word} />
              ))}
            </motion.h2>
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-t border-white/10 pt-8 mt-4 gap-8">
              <motion.p 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                  visible: {
                    transition: { staggerChildren: 0.04, delayChildren: 0.5 }
                  }
                }}
                className="text-white/60 max-w-sm text-lg font-light leading-relaxed flex flex-wrap"
              >
                {pText.map((word, i) => (
                  <AnimatedWord key={i} word={word} />
                ))}
              </motion.p>
              
              <motion.a 
                href="#contact"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-full font-heading font-medium tracking-widest hover:bg-neon-blue transition-colors duration-300"
              >
                MEET THE TEAM
                <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
