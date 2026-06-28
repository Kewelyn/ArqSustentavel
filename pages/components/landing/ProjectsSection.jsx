import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    image: "https://media.base44.com/images/public/6a3ff122db26d7ee6148a770/2cda9c069_generated_22aaa4c1.png",
    name: "Museu do Amanhã",
    city: "Rio de Janeiro, RJ",
    category: "Institucional",
    large: true,
  },
  {
    image: "https://media.base44.com/images/public/6a3ff122db26d7ee6148a770/e5e9639f2_generated_0d1a4d5b.png",
    name: "Edifício Jardim Vertical",
    city: "São Paulo, SP",
    category: "Comercial",
    large: false,
  },
  {
    image: "https://media.base44.com/images/public/6a3ff122db26d7ee6148a770/e6ce953e9_generated_8f1f9cca.png",
    name: "Parque Madureira",
    city: "Rio de Janeiro, RJ",
    category: "Urbanismo",
    large: false,
  },
  {
    image: "https://media.base44.com/images/public/6a3ff122db26d7ee6148a770/a3cb07aa4_generated_dd7bb82c.png",
    name: "Hospital Sarah Kubitschek",
    city: "Brasília, DF",
    category: "Saúde",
    large: false,
  },
  {
    image: "https://media.base44.com/images/public/6a3ff122db26d7ee6148a770/e6b6242e5_generated_9ea55178.png",
    name: "Residência Serra Verde",
    city: "Nova Lima, MG",
    category: "Residencial",
    large: true,
  },
  {
    image: "https://media.base44.com/images/public/6a3ff122db26d7ee6148a770/9c78e887e_generated_8d2030e1.png",
    name: "Praça Sustentável Ipê",
    city: "Curitiba, PR",
    category: "Espaço Público",
    large: false,
  },
];

function ProjectCard({ project, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref__={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer ${
        project.large ? "sm:col-span-2 row-span-2" : ""
      }`}
    >
      <div className={`relative overflow-hidden ${project.large ? "h-[500px] lg:h-[600px]" : "h-72 lg:h-80"}`}>
        <img
          src={project.image}
          alt={project.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2C2C2C]/80 via-[#2C2C2C]/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

        <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
          <span className="inline-block px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs text-white/90 uppercase tracking-wider font-medium mb-3 border border-white/10">
            {project.category}
          </span>
          <h3 className="font-heading font-bold text-xl lg:text-2xl text-white mb-1">{project.name}</h3>
          <p className="text-white/70 text-sm">{project.city}</p>

          <div className="mt-4 flex items-center gap-2 text-white/80 group-hover:text-white transition-colors">
            <span className="text-sm font-medium">Ver projeto</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-80px" });

  return (
    <section id="projetos" className="py-28 lg:py-36 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          ref__={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-widest text-[#5E8C61] font-semibold mb-4 block">Portfólio</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2C2C2C] tracking-tight">
            Projetos que inspiram
          </h2>
          <p className="mt-4 text-lg text-[#2C2C2C]/60 max-w-2xl mx-auto font-body">
            Conheça algumas das obras que projetamos em todo o Brasil, unindo sustentabilidade, inovação e beleza arquitetônica.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}