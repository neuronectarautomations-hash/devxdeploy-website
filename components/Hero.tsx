"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

function ElegantShape({
  className,
  delay = 0,
  width = 600,
  height = 140,
  rotate = 12,
  gradient = "from-cyan-500/40",
}: {
  className?: string;
  delay?: number;
  width?: number;
  height?: number;
  rotate?: number;
  gradient?: string;
}) {
  return (
    <motion.div
      className={cn("absolute rounded-full blur-2xl", className)}
      style={{ width, height, rotate }}
      animate={{
        y: [0, 15, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      <div className={cn("w-full h-full rounded-full bg-gradient-to-br", gradient)} />
    </motion.div>
  );
}

const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let offset = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      if (!ctx || !canvas) return;
      ctx.fillStyle = "#080808";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "rgba(0, 245, 255, 0.03)";
      ctx.lineWidth = 1;

      const gridSize = 50;
      offset = (offset + 0.5) % gridSize;

      for (let x = offset; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      for (let y = offset; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      animationId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#080808]">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />

      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/[0.03] via-transparent to-amber-500/[0.03] blur-3xl" />

      <ElegantShape
        className="left-[-100px] top-[10%]"
        delay={0}
        width={600}
        height={140}
        rotate={12}
        gradient="from-cyan-500/40 to-cyan-600/30"
      />
      <ElegantShape
        className="right-[-100px] bottom-[15%]"
        delay={1}
        width={500}
        height={120}
        rotate={-15}
        gradient="from-amber-500/40 to-amber-600/30"
      />
      <ElegantShape
        className="left-[5%] bottom-[10%]"
        delay={2}
        width={300}
        height={80}
        rotate={-8}
        gradient="from-cyan-500/30 to-cyan-600/20"
      />
      <ElegantShape
        className="right-[10%] top-[20%]"
        delay={3}
        width={200}
        height={60}
        rotate={20}
        gradient="from-amber-500/30 to-amber-600/20"
      />
      <ElegantShape
        className="left-1/2 -translate-x-1/2 top-[5%]"
        delay={4}
        width={150}
        height={40}
        rotate={-25}
        gradient="from-cyan-500/25 to-cyan-600/15"
      />

      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#080808] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/80" />

      <div className="relative z-10 text-center max-w-5xl px-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUpVariants}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 bg-gray-900/60 border border-gray-800 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span className="text-sm text-gray-300">AI Automation & Web Agency</span>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUpVariants}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
            <div className="text-white">Turn Your Business Into</div>
            <div className="bg-gradient-to-r from-cyan-300 via-white/90 to-amber-300 bg-clip-text text-transparent">
              a Revenue Machine
            </div>
          </h1>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUpVariants}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto">
            We build AI-powered websites and automations that generate leads and save time
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUpVariants}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#services"
            className="bg-[var(--cyan)] text-black px-8 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition-opacity"
          >
            See Our Work
          </a>
          <a
            href="#contact"
            className="border border-[var(--cyan)] text-[var(--cyan)] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[var(--cyan)] hover:text-black transition-all"
          >
            Book a Free Call
          </a>
        </motion.div>
      </div>
    </section>
  );
}