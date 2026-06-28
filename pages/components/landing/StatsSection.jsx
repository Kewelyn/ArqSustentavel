import React, { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 250, prefix: "+", suffix: "", label: "Projetos realizados" },
  { value: 18, prefix: "+", suffix: "", label: "Estados atendidos" },
  { value: 120, prefix: "+", suffix: " mil m²", label: "Área projetada" },
  { value: 95, prefix: "", suffix: "%", label: "Clientes satisfeitos" },
];

function Counter({ target, prefix, suffix, label, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const timer = setTimeout(() => {
      let start = 0;
      const duration = 2000;
      const startTime = Date.now();
      const step = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(eased * target));
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, delay);
    return () => clearTimeout(timer);
  }, [isInView, target, delay]);

  return (
    <motion.div
      ref__={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: delay / 1000, ease: [0.22, 1, 0.36, 1] }}
      className="text-center"
    >
      <p className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight">
        {prefix}{count}{suffix}
      </p>
      <p className="mt-3 text-white/70 text-sm sm:text-base font-medium uppercase tracking-wider">{label}</p>
    </motion.div>
  );
}

export default function StatsSection() {
  return (
    <section className="py-24 lg:py-28 bg-[#2C2C2C] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-20 w-64 h-64 bg-[#2E7D32] rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-20 w-80 h-80 bg-[#5E8C61] rounded-full blur-3xl" />
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
          {stats.map((stat, i) => (
            <Counter key={stat.label} {...stat} delay={i * 200} />
          ))}
        </div>
      </div>
    </section>
  );
}