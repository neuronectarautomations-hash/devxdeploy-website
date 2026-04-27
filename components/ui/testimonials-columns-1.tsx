"use client";

import { motion } from "motion/react";

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  avatar: string;
}

export function TestimonialColumn({
  testimonials,
  duration = 20,
  offset = 0,
}: {
  testimonials: Testimonial[];
  duration?: number;
  offset?: number;
}) {
  return (
    <div className="flex flex-col gap-4">
      <motion.div
        className="flex flex-col gap-4"
        animate={{
          translateY: "-50%",
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
          delay: offset,
        }}
      >
        {[...testimonials, ...testimonials].map((testimonial, i) => (
          <div
            key={`${testimonial.name}-${i}`}
            className="group relative bg-neutral-900/80 backdrop-blur-sm rounded-3xl border border-white/10 p-6 shadow-lg shadow-cyan-500/10 hover:shadow-cyan-500/20 hover:scale-[1.03] transition-all duration-300"
          >
            <div className="flex items-center gap-4 mb-4">
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-12 h-12 rounded-full object-cover ring-2 ring-white/10"
              />
              <div>
                <h4 className="font-semibold text-white text-sm">{testimonial.name}</h4>
                <p className="text-xs text-gray-400">{testimonial.role}</p>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">{testimonial.content}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}