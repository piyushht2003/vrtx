"use client";

import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import CustomCursor from "./components/CustomCursor";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Works from "./components/Works";
import Services from "./components/Services";
import Awards from "./components/Awards";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <CustomCursor />
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      
      <main 
        id="top"
        className={`bg-black text-white min-h-screen selection:bg-neon-blue selection:text-black transition-opacity duration-1000 overflow-x-hidden w-full max-w-[100vw] ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
      >
        <Header />
        <Hero />
        <About />
        <Works />
        <Services />
        <Awards />
        <Testimonials />
        <Footer />
      </main>
    </>
  );
}
