"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Workflow,
  Dna,
  Brain,
  Box,
  Layers,
  MessageCircle,
  Send,
  Globe,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type TechItem = {
  name: string;
  icon: React.ReactNode;
};

const tech: TechItem[] = [
  { name: "n8n", icon: <Workflow size={20} stroke="var(--cyan)" /> },
  { name: "Ollama", icon: <Dna size={20} stroke="var(--cyan)" /> },
  { name: "Claude AI", icon: <Brain size={20} stroke="var(--cyan)" /> },
  { name: "Docker", icon: <Box size={20} stroke="var(--cyan)" /> },
  { name: "Next.js", icon: <Box size={24} fill="var(--cyan)" stroke="white" /> },
  { name: "Tailwind", icon: <Layers size={20} stroke="var(--cyan)" /> },
  { name: "WhatsApp API", icon: <MessageCircle size={20} stroke="var(--cyan)" /> },
  { name: "Telegram API", icon: <Send size={20} stroke="var(--cyan)" /> },
  { name: "Google APIs", icon: <Globe size={20} stroke="var(--cyan)" /> },
];

export default function TechStack() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".tech-icon-card",
        { scale: 0.8, opacity: 0, y: 20 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.08,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: ".tech-grid",
            start: "top 85%",
          },
        },
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="tech" ref={sectionRef} className="py-24 px-6 bg-black/30">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          Our <span className="text-[var(--cyan)]">Arsenal</span>
        </h2>
        <div className="tech-grid grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
          {tech.map((item, i) => (
            <div
              key={i}
              className="tech-icon-card relative group bg-gray-900/80 backdrop-blur-sm border border-gray-800 rounded-xl p-5 flex flex-col items-center justify-center hover:border-[var(--cyan)] hover:shadow-[0_0_30px_rgba(0,245,255,0.15)] transition-all duration-300 cursor-pointer"
              style={{ 
                boxShadow: 'inset 0 0 20px rgba(0,245,255,0.02)' 
              }}
            >
              <div className="flex flex-col items-center gap-2">
                <div className="w-14 h-14 rounded-lg bg-gray-800/50 border border-gray-700 flex items-center justify-center group-hover:bg-gray-800/80 transition-colors mb-2">
                  {item.icon}
                </div>
                <span className="text-xs md:text-sm text-gray-400 group-hover:text-[var(--cyan)] transition-colors font-medium">
                  {item.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
