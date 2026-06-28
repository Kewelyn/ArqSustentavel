import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Search, PenTool, FileCheck, HardHat, CheckCircle2 } from "lucide-react";

const steps = [
  { icon: Search, title: "Levantamento", description: "Análise do terreno, briefing com o cliente e estudo de viabilidade do projeto." },
  { icon: PenTool, title: "Estudo Preliminar", description: "Desenvolvimento de conceitos, maquetes 3D e propostas de design sustentável." },
  { icon: FileCheck, title: "Projeto Executivo", description: "Detalhamento técnico completo com especificações de materiais e sistemas." },
  { icon: HardHat, title: "Acompanhamento", description: "Supervisão presencial da obra garantindo qualidade e fidelidade ao projeto." },
  { icon: CheckCircle2, title: "Entrega", description: "Finalização, vistoria técnica e entrega do espaço pronto para uso." },
];

function DesktopStep({ step, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref__={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative text-center"
    >
      <div className="w-24 h-24 mx-auto rounded-full bg-[#F7F4EE] flex items-center justify-center mb-6 relative z-10 border-4 border-white shadow-lg">
        <step.icon className="w-8 h-8 text-[#2E7D32]" />
      </div>
      <span className="text-xs text-[#5E8C61] font-bold uppercase tracking-widest mb-2 block">
        Etapa {index + 1}
      </span>
      <h3 className="font-heading font-semibold text-lg text-[#2C2C2C] mb-2">{step.title}</h3>
      <p className="text-sm text-[#2C2C2C]/55 leading-relaxed font-body">{step.description}</p>
    </motion.div>
  );
}

function MobileStep({ step, index, isLast }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  return (
    <motion.div
      ref__={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex gap-5"
    >
      <div className="flex flex-col items-center">
        <div className="w-14 h-14 rounded-full bg-[#F7F4EE] flex items-center justify-center flex-shrink-0 border-2 border-white shadow-md">
          <step.icon className="w-6 h-6 text-[#2E7D32]" />
        </div>
        {!isLast && <div className="w-px h-full bg-[#2E7D32]/20 mt-2" />}
      </div>
      <div className="pb-8">
        <span className="text-xs text-[#5E8C61] font-bold uppercase tracking-widest">Etapa {index + 1}</span>
        <h3 className="font-heading font-semibold text-lg text-[#2C2C2C] mt-1">{step.title}</h3>
        <p className="text-sm text-[#2C2C2C]/55 leading-relaxed font-body mt-1">{step.description}</p>
      </div>
    </motion.div>
  );
}

export default function ProcessSection() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-80px" });

  return (
    <section id="processo" className="py-28 lg:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          ref__={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <span className="text-sm uppercase tracking-widest text-[#5E8C61] font-semibold mb-4 block">Processo</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2C2C2C] tracking-tight">
            Como trabalhamos
          </h2>
          <p className="mt-4 text-lg text-[#2C2C2C]/60 max-w-2xl mx-auto font-body">
            Um processo transparente e colaborativo do início ao fim, garantindo resultados excepcionais em cada projeto.
          </p>
        </motion.div>

        <div className="hidden lg:block relative">
          <div className="absolute top-12 left-0 right-0 h-px bg-[#2E7D32]/20" />
          <div className="grid grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <DesktopStep key={step.title} step={step} index={i} />
            ))}
          </div>
        </div>

        <div className="lg:hidden space-y-8">
          {steps.map((step, i) => (
            <MobileStep key={step.title} step={step} index={i} isLast={i === steps.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );