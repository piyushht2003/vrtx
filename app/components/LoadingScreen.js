"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Lock body scroll while loading
    document.body.style.overflow = "hidden";

    const duration = 2000;
    const intervalTime = 30;
    const steps = duration / intervalTime;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      const newProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(newProgress);

      if (currentStep >= steps) {
        clearInterval(interval);
        // Unlock scroll after animation starts finishing
        setTimeout(() => {
          document.body.style.overflow = "auto";
          onComplete();
        }, 1200); // 1.2s gives time for the doors and zoom to finish
      }
    }, intervalTime);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "auto";
    };
  }, [onComplete]);

  return (
    <motion.div className="fixed inset-0 z-[100] flex items-center justify-center pointer-events-none">
      {/* Top Door */}
      <motion.div 
        className="absolute top-0 left-0 w-full h-1/2 bg-black origin-top z-10 border-b border-neon-blue/20"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: progress === 100 ? 0 : 1 }}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
      />
      {/* Bottom Door */}
      <motion.div 
        className="absolute bottom-0 left-0 w-full h-1/2 bg-black origin-bottom z-10 border-t border-neon-pink/20"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: progress === 100 ? 0 : 1 }}
        transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 0.1 }}
      />

      {/* Central Content */}
      <div className="relative z-20 flex flex-col items-center">
        {/* Massive Text Zoom */}
        <motion.div 
          className="text-white mix-blend-difference"
          initial={{ scale: 0.5, opacity: 0, filter: "blur(10px)" }}
          animate={{ 
            scale: progress === 100 ? 80 : 1, 
            opacity: progress === 100 ? 0 : 1,
            filter: progress === 100 ? "blur(0px)" : "blur(0px)"
          }}
          transition={{ 
            duration: progress === 100 ? 1.2 : 0.8, 
            ease: progress === 100 ? "easeInOut" : "easeOut" 
          }}
        >
          <h1 className="text-5xl md:text-[10rem] font-heading font-black tracking-tighter uppercase">
            VRTX
          </h1>
        </motion.div>

        {/* Loading Counter */}
        <motion.div 
          animate={{ 
            opacity: progress === 100 ? 0 : 1, 
            y: progress === 100 ? 50 : 0 
          }}
          transition={{ duration: 0.4 }}
          className="absolute top-[120%] flex flex-col items-center gap-6 w-full"
        >
          <span className="font-heading font-light tracking-[0.5em] text-2xl text-white">
            {progress}%
          </span>
          <div className="w-64 h-[1px] bg-white/20 relative overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-neon-blue to-neon-pink"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      </div>

      {/* Screen Glitch on 100% */}
      {progress === 100 && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0, 0.5, 0] }}
          transition={{ duration: 0.4 }}
          className="absolute inset-0 bg-white z-50 pointer-events-none mix-blend-overlay"
        />
      )}
    </motion.div>
  );
}
