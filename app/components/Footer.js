"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="min-h-screen bg-black pt-32 pb-10 relative overflow-hidden flex flex-col">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-blue/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32">
          {/* Left / CTA */}
          <div>
            <h2 className="text-4xl md:text-7xl font-heading font-light leading-tight mb-8">
              Got a vision?<br/>
              Let&apos;s make it <span className="text-neon-pink italic">happen!</span>
            </h2>
            <p className="text-white/60 text-xl max-w-md mb-10">
              Drop us a line at{" "}
              <a 
                href="mailto:info@vrtx.com" 
                className="text-white hover:text-neon-blue transition-colors underline decoration-white/30 underline-offset-4"
              >
                info@vrtx.com
              </a>
            </p>

            <div className="flex gap-4">
              <button className="bg-white text-black px-8 py-4 rounded-full font-heading font-bold uppercase tracking-widest hover:bg-neon-blue transition-colors">
                Call Us
              </button>
              <button className="border border-white/20 text-white px-8 py-4 rounded-full font-heading font-bold uppercase tracking-widest hover:border-neon-pink hover:text-neon-pink transition-colors">
                Meet Us
              </button>
            </div>
          </div>

          {/* Right / Socials & Links */}
          <div className="flex flex-col md:items-end justify-end">
            <div className="flex flex-col gap-4 text-left md:text-right">
              <h4 className="text-white/40 uppercase tracking-[0.2em] text-sm mb-2">
                Social
              </h4>
              <a href="#" className="text-2xl hover:text-neon-blue transition-colors">
                Instagram
              </a>
              <a href="#" className="text-2xl hover:text-neon-blue transition-colors">
                LinkedIn
              </a>
              <a href="#" className="text-2xl hover:text-neon-blue transition-colors">
                Twitter (X)
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-auto pt-16 flex flex-col md:flex-row justify-between items-center border-t border-white/10 gap-6">
          <a 
            href="#top"
            className="flex items-center gap-2 group cursor-pointer" 
          >
            <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center group-hover:border-neon-blue group-hover:bg-neon-blue/10 transition-colors">
              <ArrowUp className="w-4 h-4 group-hover:text-neon-blue transition-colors" />
            </div>
            <span className="uppercase tracking-widest text-sm group-hover:text-neon-blue transition-colors">To Top</span>
          </a>

          <div className="text-white/40 text-sm flex flex-wrap justify-center">
            &copy; {new Date().getFullYear()} VRTX Concept. All Rights Reserved.
          </div>

          <div className="flex gap-6 text-sm text-white/40 uppercase tracking-wider">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
