import React from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { TreePine, Building2, Flower2, Zap } from "lucide-react";

const MATERIALS_IMG = "https://media.base44.com/images/public/6a3ff122db26d7ee6148a770/5ba7615ef_generated_e1c505aa.png";

const services = [
  {
    icon: TreePine,
    title: "Arquitetura Sustentável",
    description: "Projetos que respeitam o meio ambiente com materiais ecológicos, eficiência energética e integração com a paisagem natural."
  },
  {
    icon: Building2,
    title: "Urbanismo Inteligente",
    description: "Planejamento urbano que promove mobilidade, acessibilidade, áreas verdes e qualidade de vida nas cidades."
  },
  {
    icon: Flower2,
    title: "Paisagismo Biofílico",
    description: "Jardins, praças e espaços verdes que reconectam as pessoas com a natureza em ambientes urbanos e residenciais."
  },
  {
    icon: Zap,
    title: "Eficiência Energética",
    description: "Soluções inteligentes de iluminação, ventilação e energia renovável para edifícios de alto desempenho."
  },
];

function AnimatedCard({ service, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref__={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group relative bg-white rounded-2xl p-8 hover:shadow-xl hover:shadow-[#2E7D32]/5 transition-all duration-500 border border-[#F7F4EE] hover:-translate-y-2"
    >
      <div className="w-14 h-14 rounded-2xl bg-[#F7F4EE] flex items-center justify-center mb-6 group-hover:bg-[#2E7D32]/10 transition-colors duration-300">
        <service.icon className="w-6 h-6 text-[#2E7D32]" />
      </div>
      <h3 className="font-heading font-semibold text-xl text-[#2C2C2C] mb-3">{service.title}</h3>
      <p className="text-[#2C2C2C]/60 leading-relaxed font-body">{service.description}</p>
    </motion.div>
  );
}

export default function AboutSection() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-80px" });

  return (
    <section id="sobre" className="py-28 lg:py-36 bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-20">
          <motion.div
            ref__={titleRef}
            initial={{ opacity: 0, x: -40 }}
            animate={titleInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-sm uppercase tracking-widest text-[#5E8C61] font-semibold mb-4 block">Sobre nós</span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2C2C2C] leading-tight tracking-tight">
              Criamos espaços que dialogam com a{" "}
              <span className="text-[#2E7D32]">natureza</span>
            </h2>
            <p className="mt-6 text-lg text-[#2C2C2C]/60 leading-relaxed font-body max-w-lg">
              A Verde Viva é um escritório de arquitetura e urbanismo que nasceu da paixão por construir um futuro mais sustentável. 
              Há mais de 15 anos, projetamos edifícios, residências, parques e espaços públicos que unem tecnologia, 
              beleza e responsabilidade ambiental em todo o Brasil.
            </p>
            <p className="mt-4 text-lg text-[#2C2C2C]/60 leading-relaxed font-body max-w-lg">
              Nossa equipe multidisciplinar trabalha com arquitetura bioclimática, materiais ecológicos e soluções 
              inteligentes para criar projetos que reduzem o impacto ambiental sem abrir mão do conforto e da estética.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={titleInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl shadow-[#2C2C2C]/10">
              <img src={MATERIALS_IMG} alt="Materiais sustentáveis de construção" className="w-full h-80 lg:h-96 object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white/80 backdrop-blur-xl rounded-2xl p-5 shadow-lg border border-white/50">
              <p className="font-heading font-bold text-3xl text-[#2E7D32]">15+</p>
              <p className="text-sm text-[#2C2C2C]/60 font-medium">anos de experiência</p>
            </div>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <AnimatedCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}