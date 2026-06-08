"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-neon-pink/10 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-deep-blue/40 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 w-full flex flex-col md:flex-row justify-between items-start md:items-center mt-20">
        {/* Left Typography */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", staggerChildren: 0.2, delay: 2.5 }}
          className="flex flex-col gap-2 md:gap-4"
        >
          {["DESIGN", "DEV", "DIGITAL"].map((text, i) => (
            <motion.h1 
              key={text}
              initial={{ opacity: 0, scale: 0.8, y: 80 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ 
                type: "spring",
                stiffness: 200,
                damping: 15,
                delay: i * 0.15 + 2.6 
              }}
              className="text-5xl md:text-8xl lg:text-9xl font-heading font-black tracking-tighter hover:text-neon-blue transition-colors duration-500"
              style={{
                WebkitTextStroke: "1px rgba(255,255,255,0.2)",
                color: i === 0 ? "white" : "transparent"
              }}
            >
              {text}
            </motion.h1>
          ))}
        </motion.div>

        {/* Right Nav Layout */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 2.8, ease: "easeOut" }}
          className="mt-16 md:mt-0 flex flex-col items-start md:items-end gap-6"
        >
          {["Works", "Studio", "Contact"].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{ x: -10, color: "#00f3ff" }}
              className="text-2xl md:text-4xl font-heading font-light tracking-wide flex items-center gap-4 group"
            >
              <span className="w-8 h-[1px] bg-white/30 group-hover:bg-neon-blue transition-colors" />
              {item}
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-widest text-white/50">Scroll</span>
        <div className="w-px h-12 bg-white/20 relative overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-full h-1/2 bg-neon-blue absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
}
