"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isMobileMenuOpen]);

  const navLinks = ["Works", "Studio", "Contact"];

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-colors duration-300 ${
          scrolled || isMobileMenuOpen ? "bg-black/80 backdrop-blur-md py-4" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <a href="#top" className="group flex items-center gap-2 relative z-50">
            <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center group-hover:border-neon-blue transition-colors duration-500">
              <span className="font-heading font-bold text-xl group-hover:text-neon-blue transition-colors duration-500">
                V
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative text-sm uppercase tracking-widest font-medium overflow-hidden group"
              >
                <span className="block transition-transform duration-500 group-hover:-translate-y-full">
                  {item}
                </span>
                <span className="absolute top-full left-0 block transition-transform duration-500 group-hover:-translate-y-full text-neon-blue">
                  {item}
                </span>
              </a>
            ))}
            <div className="w-px h-4 bg-white/30 mx-2" />
            <div className="flex gap-2 text-xs uppercase tracking-widest">
              <button className="text-white hover:text-neon-blue transition-colors">IT</button>
              <span className="text-white/30">-</span>
              <button className="text-white/50 hover:text-neon-blue transition-colors">EN</button>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden flex flex-col justify-center items-center gap-1.5 z-50 w-10 h-10"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <motion.span 
              animate={isMobileMenuOpen ? { rotate: 45, y: 3 } : { rotate: 0, y: 0 }}
              className="w-6 h-px bg-white block"
            />
            <motion.span 
              animate={isMobileMenuOpen ? { rotate: -45, y: -3 } : { rotate: 0, y: 0 }}
              className="w-6 h-px bg-white block"
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 bg-black flex flex-col justify-center items-center"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((item, i) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className="text-4xl font-heading font-light hover:text-neon-blue transition-colors"
                >
                  {item}
                </motion.a>
              ))}
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex gap-4 mt-8 text-sm uppercase tracking-widest border-t border-white/20 pt-8"
              >
                <button className="text-white hover:text-neon-blue transition-colors">IT</button>
                <span className="text-white/30">|</span>
                <button className="text-white/50 hover:text-neon-blue transition-colors">EN</button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
