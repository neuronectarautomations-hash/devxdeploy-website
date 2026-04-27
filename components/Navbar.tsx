"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: "top -80",
        onUpdate: (self) => {
          setScrolled(self.progress > 0);
        },
      });
    }, navRef);
    return () => ctx.revert();
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-2xl font-bold font-mono">
          <span className="text-[var(--cyan)]">DevX</span>
          <span className="text-white">Deploy</span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-gray-300 hover:text-white transition-colors">Services</a>
          <a href="#process" className="text-gray-300 hover:text-white transition-colors">Process</a>
          <a href="#tech" className="text-gray-300 hover:text-white transition-colors">Tech</a>
          <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a>
        </div>
        <a
          href="#contact"
          className="bg-[var(--cyan)] text-black px-5 py-2 rounded-full font-medium hover:opacity-90 transition-opacity"
        >
          Book a Call
        </a>
      </div>
    </nav>
  );
}