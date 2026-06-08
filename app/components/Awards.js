"use client";

import { motion } from "framer-motion";

const awards = [
  { platform: "Awwwards", recognition: "Site of the Day", project: "Tamashii" },
  { platform: "CSS Design Awards", recognition: "Website of the Day", project: "Sperotto S.p.A." },
  { platform: "FWA", recognition: "FWA of the Day", project: "Neon Genesis" },
  { platform: "Awwwards", recognition: "Honorable Mention", project: "Aura Architecture" },
];

export default function Awards() {
  return (
    <section id="awards" className="min-h-screen py-32 bg-black relative z-10 flex items-center">
      <div className="container mx-auto px-6 md:px-12 w-full">
        <div className="mb-20 flex justify-between items-end border-b border-white/20 pb-8">
          <h2 className="text-4xl md:text-6xl font-heading font-light">Recognitions</h2>
          <span className="hidden md:block text-sm uppercase tracking-[0.2em] text-white/50">04 — Awards</span>
        </div>

        <div className="flex flex-col">
          {awards.map((award, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: idx * 0.1 }}
              className="group flex flex-col md:flex-row justify-between items-start md:items-center py-8 border-b border-white/10 hover:bg-white/5 transition-colors duration-300 px-4 -mx-4 rounded-xl cursor-default"
            >
              <div className="flex-1 w-full md:w-auto mb-2 md:mb-0">
                <p className="text-lg md:text-xl font-bold group-hover:text-neon-pink transition-colors duration-300">{award.platform}</p>
              </div>
              <div className="flex-1 w-full md:w-auto mb-2 md:mb-0">
                <p className="text-white/60 md:text-center group-hover:text-white transition-colors duration-300">{award.recognition}</p>
              </div>
              <div className="flex-1 w-full md:w-auto text-left md:text-right">
                <p className="font-heading tracking-wider group-hover:text-neon-blue transition-colors duration-300">{award.project}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
