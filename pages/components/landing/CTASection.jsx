import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 lg:py-36 bg-[#2E7D32] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <svg className="absolute -top-20 -left-20 w-[600px] h-[600px]" viewBox="0 0 500 500">
          <circle cx="250" cy="250" r="200" stroke="white" strokeWidth="0.5" fill="none" />
          <circle cx="250" cy="250" r="300" stroke="white" strokeWidth="0.3" fill="none" />
        </svg>
        <svg className="absolute -bottom-10 -right-10 w-[400px] h-[400px]" viewBox="0 0 400 400">
          <path d="M200,30 Q300,80 260,180 Q220,280 300,340 Q180,370 120,280 Q60,190 120,110 Q180,30 200,30Z" stroke="white" strokeWidth="0.5" fill="none" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-10 text-center relative">
        <motion.div
          ref__={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-6xl text-white leading-tight tracking-tight">
            Vamos construir um futuro mais sustentável?
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-white/80 max-w-2xl mx-auto font-body leading-relaxed">
            Entre em contato com nossa equipe e descubra como transformar seu projeto em uma referência de arquitetura sustentável.
          </p>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              const el = document.querySelector("#contato");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            className="mt-10 inline-flex items-center gap-3 px-10 py-5 bg-white text-[#2E7D32] font-bold text-lg rounded-full hover:shadow-2xl hover:shadow-black/20 transition-all"
          >
            Fale com nossa equipe
            <ArrowRight className="w-5 h-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}