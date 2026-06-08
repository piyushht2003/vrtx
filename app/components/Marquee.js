"use client";

import { motion } from "framer-motion";

export default function Marquee() {
  const text = "DISCOVER • DISCOVER • DISCOVER • DISCOVER • ";

  return (
    <div className="w-full bg-neon-blue text-black py-3 overflow-hidden flex items-center relative z-40">
      <motion.div
        className="flex whitespace-nowrap font-heading font-bold text-sm tracking-[0.2em]"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 10,
        }}
      >
        <span>{text}</span>
        <span>{text}</span>
        <span>{text}</span>
        <span>{text}</span>
      </motion.div>
    </div>
  );
}
