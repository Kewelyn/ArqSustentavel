import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const HERO_IMG = "https://media.base44.com/images/public/6a3ff122db26d7ee6148a770/a7f56ac53_generated_4a37b914.png";

export default function HeroSection() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={HERO_IMG} alt="Construção sustentável brasileira integrada à natureza" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C2C2C]/85 via-[#2C2C2C]/50 to-transparent" />
      </div>

      <div className="absolute top-20 right-10 w-96 h-96 bg-[#2E7D32]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-[#5E8C61]/10 rounded-full blur-3xl pointer-events-none" />
      <svg className="absolute bottom-0 right-0 w-1/2 h-auto opacity-5 pointer-events-none" viewBox="0 0 500 400">
        <path d="M250,50 Q350,100 300,200 Q250,300 350,350 Q200,380 150,300 Q100,220 150,150 Q200,80 250,50Z" fill="#2E7D32" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full pt-28 pb-20">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-[#5E8C61] animate-pulse" />
            <span className="text-sm text-white/90 font-medium tracking-wide">Arquitetura sustentável desde 2008</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-tight tracking-tight"
          >
            Arquitetura que{" "}
            <span className="text-[#5E8C61]">transforma</span> espaços e{" "}
            <span className="text-[#5E8C61]">preserva</span> o futuro.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-lg sm:text-xl text-white/80 leading-relaxed max-w-xl font-body"
          >
            Projetamos edifícios, residências e espaços urbanos sustentáveis que unem inovação, eficiência energética e bem-estar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-4 mt-10"
          >
            <button
              onClick={() => scrollTo("#projetos")}
              className="group px-8 py-4 bg-white text-[#2C2C2C] font-semibold rounded-full hover:shadow-2xl hover:shadow-white/20 transition-all flex items-center justify-center gap-2"
            >
              Conheça nossos projetos
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollTo("#contato")}
              className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold rounded-full hover:bg-white/20 transition-all"
            >
              Solicite um orçamento
            </button>
          </motion.div>
        </div>
      </div>

      <motion.button
        onClick={() => scrollTo("#sobre")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors"
      >
        <span className="text-xs uppercase tracking-widest font-medium">Explorar</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.5 }}>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}