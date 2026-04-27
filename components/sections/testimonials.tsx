"use client";

import { motion } from "motion/react";
import { TestimonialColumn, type Testimonial } from "@/components/ui/testimonials-columns-1";

const testimonials: Testimonial[] = [
  {
    name: "Arjun Mehta",
    role: "Founder",
    content: "Dev x Deploy automated our entire lead system. We went from manual chaos to fully streamlined workflows.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Sarah Khan",
    role: "Operations Head",
    content: "Their AI automation saved us 20+ hours every week. Absolute game changer.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Rahul Verma",
    role: "Startup CEO",
    content: "They built our SaaS product and handled scaling flawlessly.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Ayesha Iqbal",
    role: "Marketing Lead",
    content: "Our conversions increased significantly after implementing their AI systems.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face",
  },
  {
    name: "Daniel Joseph",
    role: "CTO",
    content: "The automation + deployment setup was insanely smooth.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-24 px-6 bg-black overflow-hidden mt-32">
      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(0, 245, 255, 0.3) 1px, transparent 1px),
                          linear-gradient(90deg, rgba(0, 245, 255, 0.3) 1px, transparent 1px)`,
        backgroundSize: '50px 50px',
      }} />

      {/* Subtle glow accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20 relative z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-gray-900/60 border border-gray-800 rounded-full px-4 py-2 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-sm text-gray-300">Client Results</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          >
            <span className="bg-gradient-to-r from-cyan-400 via-white to-yellow-400 bg-clip-text text-transparent">
              Trusted by Teams Building
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-white to-yellow-400 bg-clip-text text-transparent">
              Revenue Machines
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-gray-400 max-w-2xl mx-auto"
          >
            See how our AI systems and automations are transforming businesses.
          </motion.p>
        </div>

        {/* Testimonial Columns with fade masks */}
        <div className="relative">
          {/* Top fade mask - covers cards animating upward */}
          <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black to-transparent z-10 pointer-events-none" />
          {/* Bottom fade mask */}
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <TestimonialColumn
              testimonials={testimonials}
              duration={15}
              offset={0}
            />
            <TestimonialColumn
              testimonials={testimonials}
              duration={18}
              offset={-5}
            />
            <TestimonialColumn
              testimonials={testimonials}
              duration={20}
              offset={-10}
            />
          </div>
        </div>
      </div>
    </section>
  );
}