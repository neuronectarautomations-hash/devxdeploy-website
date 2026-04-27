"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "motion/react";
import { Globe, Bot, Target, Workflow, Blocks, Rocket } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Globe,
    title: "Custom Websites",
    description: "Fast, modern websites built with Next.js that convert visitors into customers.",
    gradient: "from-cyan-500/20 to-cyan-600/10",
  },
  {
    icon: Bot,
    title: "AI Automation",
    description: "Intelligent workflows using n8n and WhatsApp integration to automate your business.",
    gradient: "from-purple-500/20 to-purple-600/10",
  },
  {
    icon: Target,
    title: "Lead Generation",
    description: "Automated systems to capture, qualify, and nurture leads 24/7.",
    gradient: "from-amber-500/20 to-amber-600/10",
  },
  {
    icon: Workflow,
    title: "Workflow Optimization",
    description: "Streamline operations with custom automation that saves time and reduces errors.",
    gradient: "from-emerald-500/20 to-emerald-600/10",
  },
  {
    icon: Blocks,
    title: "No-Code Solutions",
    description: "Powerful tools built without code to empower your team without developer dependency.",
    gradient: "from-pink-500/20 to-pink-600/10",
  },
  {
    icon: Rocket,
    title: "AI Agent Deployment",
    description: "Deploy custom AI agents that handle customer support, sales, and more.",
    gradient: "from-orange-500/20 to-orange-600/10",
  },
];

function AnimatedIcon({ icon: Icon, gradient }: { icon: any; gradient: string }) {
  return (
    <div className="relative w-14 h-14 mb-4">
      {/* Glow effect */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

      {/* Icon container */}
      <motion.div
        className="relative w-full h-full bg-gray-800/50 rounded-xl flex items-center justify-center border border-gray-700 group-hover:border-cyan-500/50 transition-colors duration-300"
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <Icon className="w-7 h-7 text-[var(--cyan)]" />
      </motion.div>
    </div>
  );
}

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [areElementsReady, setAreElementsReady] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    // Wait one tick to ensure DOM nodes exist
    const id = requestAnimationFrame(() => setAreElementsReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!areElementsReady) return;

    const ctx = gsap.context(() => {
      // Title animation: only run if title exists
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current || undefined,
              start: "top 75%",
            },
          }
        );
      }

      // Card animations with stagger: only run if grid exists
      const cards = gridRef.current?.querySelectorAll?.(".service-card");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 60, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "back.out(1.7)",
            scrollTrigger: {
              trigger: gridRef.current || undefined,
              start: "top 80%",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx?.revert?.();
  }, [areElementsReady]);

  return (
    <section id="services" ref={sectionRef} className="py-24 px-6 relative overflow-hidden">
      {/* Background glow accents */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.h2
          ref={titleRef}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          What We <span className="text-[var(--cyan)]">Build</span>
        </motion.h2>

        <div ref={gridRef} className="service-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              className="service-card group relative bg-gray-900/50 backdrop-blur-sm border border-gray-800 p-6 rounded-2xl hover:border-cyan-500/50 transition-all duration-300 overflow-hidden"
              onMouseEnter={() => setHoveredCard(i)}
              onMouseLeave={() => setHoveredCard(null)}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              {/* Animated gradient background on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              {/* Content */}
              <div className="relative z-10">
                <AnimatedIcon icon={service.icon} gradient={service.gradient} />

                <motion.h3
                  className="text-xl font-semibold mb-2 group-hover:text-[var(--cyan)] transition-colors duration-300"
                  animate={hoveredCard === i ? { x: 4 } : { x: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {service.title}
                </motion.h3>

                <motion.p
                  className="text-gray-400"
                  animate={hoveredCard === i ? { x: 4 } : { x: 0 }}
                  transition={{ duration: 0.2, delay: 0.05 }}
                >
                  {service.description}
                </motion.p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
