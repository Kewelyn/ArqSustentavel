import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    photo: "https://media.base44.com/images/public/6a3ff122db26d7ee6148a770/3f226b5bc_generated_57d040a5.png",
    name: "Mariana Almeida",
    role: "Diretora Executiva, EcoTech Brasil",
    stars: 5,
    text: "A Verde Viva transformou nossa sede corporativa em um edifício sustentável de referência. A economia de energia superou 40% e nossos colaboradores adoram o ambiente biofílico.",
  },
  {
    photo: "https://media.base44.com/images/public/6a3ff122db26d7ee6148a770/6e8d0fc59_generated_a7ed700a.png",
    name: "Roberto Carvalho",
    role: "Secretário de Urbanismo, Curitiba",
    stars: 5,
    text: "O projeto do parque urbano que desenvolveram para nossa cidade é excepcional. A integração entre áreas verdes, lazer e infraestrutura sustentável criou um novo marco para Curitiba.",
  },
  {
    photo: "https://media.base44.com/images/public/6a3ff122db26d7ee6148a770/41764a174_generated_bf13980c.png",
    name: "Camila Ferreira",
    role: "Proprietária, Casa Serra Verde",
    stars: 5,
    text: "Minha residência sustentável ficou além do que imaginei. A casa praticamente se aquece sozinha, coleta água da chuva e se integra perfeitamente à Mata Atlântica ao redor.",
  },
];

function TestimonialCard({ testimonial, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref__={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-[#F7F4EE] hover:shadow-xl hover:shadow-[#2E7D32]/5 transition-all duration-500"
    >
      <Quote className="w-8 h-8 text-[#2E7D32]/15 mb-4" />
      <p className="text-[#2C2C2C]/70 leading-relaxed font-body text-base mb-8">
        "{testimonial.text}"
      </p>
      <div className="flex items-center gap-4">
        <img
          src={testimonial.photo}
          alt={testimonial.name}
          className="w-14 h-14 rounded-full object-cover ring-2 ring-[#F7F4EE]"
        />
        <div>
          <p className="font-heading font-semibold text-[#2C2C2C]">{testimonial.name}</p>
          <p className="text-sm text-[#2C2C2C]/50">{testimonial.role}</p>
          <div className="flex gap-0.5 mt-1">
            {Array.from({ length: testimonial.stars }).map((_, j) => (
              <Star key={j} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true, margin: "-80px" });

  return (
    <section id="depoimentos" className="py-28 lg:py-36 bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <motion.div
          ref__={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <span className="text-sm uppercase tracking-widest text-[#5E8C61] font-semibold mb-4 block">Depoimentos</span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[#2C2C2C] tracking-tight">
            O que nossos clientes dizem
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <TestimonialCard key={t.name} testimonial={t} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}