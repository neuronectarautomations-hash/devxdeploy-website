"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  { title: "Discovery Call", description: "We learn about your business, goals, and pain points." },
  { title: "Build & Automate", description: "We design and develop your custom solution." },
  { title: "Launch & Scale", description: "We deploy and optimize for maximum growth." },
];

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".process-step",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".process-steps",
            start: "top 80%",
          },
        }
      );

      gsap.fromTo(
        lineRef.current,
        { strokeDashoffset: 1000 },
        {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".process-line",
            start: "top 80%",
            end: "bottom 20%",
            scrub: 1,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          How It <span className="text-[var(--cyan)]">Works</span>
        </h2>
        <div className="process-steps relative">
          <svg className="process-line absolute top-8 left-0 w-full h-2 hidden md:block" preserveAspectRatio="none">
            <line ref={lineRef} x1="0" y1="0" x2="100%" y2="0" stroke="var(--cyan)" strokeWidth="2" strokeDasharray="1000" />
          </svg>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="process-step text-center">
                <div className="w-16 h-16 bg-[var(--cyan)] rounded-full flex items-center justify-center mx-auto mb-4 text-black font-bold text-xl">
                  {i + 1}
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}