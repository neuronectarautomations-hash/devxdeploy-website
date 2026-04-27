"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Marquee() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(".marquee-text", {
        xPercent: -50,
        repeat: -1,
        ease: "none",
        duration: 20,
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const text = "AI Automation · Web Development · Lead Generation · CRM Flows · AI Agents ·";

  return (
    <section className="py-8 overflow-hidden bg-black/50">
      <div ref={containerRef} className="relative">
        <div className="marquee-text absolute whitespace-nowrap">
          <span className="text-2xl md:text-3xl font-bold text-gray-500">{text}</span>
          <span className="text-2xl md:text-3xl font-bold text-gray-500 ml-4">{text}</span>
        </div>
      </div>
    </section>
  );
}