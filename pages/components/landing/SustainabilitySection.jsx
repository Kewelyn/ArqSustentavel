import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sun, CloudRain, TreePine, Sprout, Recycle, Wind, Globe } from "lucide-react";

const technologies = [
  { icon: Sun, label: "Energia Solar", description: "Painéis fotovoltaicos integrados à arquitetura para máxima eficiência." },
  { icon: CloudRain, label: "Captação de Água", description: "Sistemas inteligentes de coleta e reaproveitamento de água pluvial." },
  { icon: TreePine, label: "Telhados Verdes", description: "Cobertura vegetal que reduz ilhas de calor e melhora o isolamento térmico." },
  { icon: Sprout, label: "Jardins Verticais", description: "Paredes vivas que purificam o ar e trazem a natureza para a cidade." },
  { icon: Recycle, label: "Materiais Ecológicos", description: "Madeira certificada, concreto reciclado e materiais de baixo impacto." },
  { icon: Wind, label: "Ventilação Natural", description: "Projetos bioclimáticos que aproveitam os ventos para conforto térmico." },
  { icon: Globe, label: "Eficiência Energética", description: "Certificações LEED e AQUA para edifícios de alto desempenho." },
];

function TechCard({ tech, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref__={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-white/60 backdrop-blur-xl rounded-2xl p-7 border border-white/80 hover:bg-white hover:shadow-xl hover:shadow-[#2E7D32]/5 transition-all duration-500 hover:-translate-y-1"
    >
      <div className="w-12 h-12 rounded-xl bg-[#2E7D32]/10 flex items-center justify-center mb-5 group-hover:bg-[#2E7D32] group-hover:scale-110 transition-all duration-300">
        <tech.icon className="w-5 h-5 text-[#2E7D32] group-hover:text-white transition-colors duration-300" />
      </div>
      <h3 className="font-heading font-semibold text-lg text-[#2C2C2C] mb-2">{tech.label}</h3>
      <p className="text-sm text-[#2C2C2C]/55 leading-relaxed font-body">{tech.description}</p>
    </motion.div>
  );
}

export default function SustainabilitySection() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-80px" });

  return (
    <section id="sustentabilidade" className="py-28 lg:py-36 bg-[#F7F4EE] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#2E7D32]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#5E8C61]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <motion.div
          ref__={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-widest text-[#5E8C61] font-semibold mb-4 block">Sustentabilidade</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2C2C2C] tracking-tight">
            Tecnologias para um futuro verde
          </h2>
          <p className="mt-4 text-lg text-[#2C2C2C]/60 max-w-2xl mx-auto font-body">
            Aplicamos as tecnologias mais avançadas em construção sustentável para criar edifícios eficientes, saudáveis e ambientalmente responsáveis.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {technologies.map((tech, i) => (
            <TechCard key={tech.label} tech={tech} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}