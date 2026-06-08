"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "VRTX transformed our digital presence. Their attention to motion and structure is unparalleled.",
    author: "Elena Rossi",
    role: "Marketing Director, Tamashii"
  },
  {
    quote: "Working with them felt like collaborating with true artists who understand business goals.",
    author: "Marco Bianchi",
    role: "CEO, Aura Architecture"
  },
  {
    quote: "The boldest and most technically sound agency we have ever partnered with.",
    author: "Sarah Jenkins",
    role: "Founder, Neon Genesis"
  }
];

export default function Testimonials() {
  return (
    <section className="min-h-screen py-32 bg-zinc-950/50 relative z-10 flex items-center">
      <div className="container mx-auto px-6 md:px-12 w-full">
        <div className="mb-20 flex justify-between items-end border-b border-white/20 pb-8">
          <h2 className="text-4xl md:text-6xl font-heading font-light">Client Voices</h2>
          <span className="hidden md:block text-sm uppercase tracking-[0.2em] text-white/50">05 — Testimonials</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {testimonials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: idx * 0.2 }}
              className="flex flex-col justify-between border border-white/10 rounded-2xl p-8 hover:bg-white/5 transition-colors duration-500 group"
            >
              <p className="text-xl md:text-2xl font-light leading-relaxed mb-12 text-white/80 group-hover:text-white transition-colors duration-500">
                &quot;{item.quote}&quot;
              </p>
              
              <div className="flex flex-col gap-1">
                <span className="font-heading font-bold text-lg text-neon-blue">{item.author}</span>
                <span className="text-sm text-white/40 uppercase tracking-widest">{item.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
