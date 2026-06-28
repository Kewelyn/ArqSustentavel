import React from "react";
import { Leaf, Mail, Phone, MapPin, Instagram, Linkedin, Facebook } from "lucide-react";

const quickLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Projetos", href: "#projetos" },
  { label: "Sustentabilidade", href: "#sustentabilidade" },
  { label: "Processo", href: "#processo" },
  { label: "Depoimentos", href: "#depoimentos" },
];

const services = [
  "Arquitetura Sustentável",
  "Urbanismo Inteligente",
  "Paisagismo Biofílico",
  "Eficiência Energética",
  "Consultoria Ambiental",
];

export default function Footer() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="contato" className="bg-[#2C2C2C] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#2E7D32] flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-bold text-xl tracking-tight">
                Verde<span className="text-[#5E8C61]">Viva</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed font-body max-w-xs">
              Arquitetura e urbanismo sustentável. Projetamos o futuro com responsabilidade, inovação e respeito à natureza.
            </p>
            <div className="flex gap-3 mt-6">
              <a href__="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#2E7D32] transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href__="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#2E7D32] transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href__="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#2E7D32] transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-widest mb-6 text-white/80">Navegação</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button onClick={() => scrollTo(link.href)} className="text-white/50 hover:text-[#5E8C61] transition-colors text-sm font-body">
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-widest mb-6 text-white/80">Serviços</h4>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s} className="text-white/50 text-sm font-body">{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-sm uppercase tracking-widest mb-6 text-white/80">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#5E8C61] mt-0.5 flex-shrink-0" />
                <span className="text-white/50 text-sm font-body">Av. Paulista, 1578 — São Paulo, SP<br/>CEP 01310-200</span>
              </li>
              <li>
                <a href__="tel:+5511999887766" className="flex items-center gap-3 text-white/50 hover:text-[#5E8C61] transition-colors text-sm font-body">
                  <Phone className="w-4 h-4 text-[#5E8C61] flex-shrink-0" />
                  (11) 99988-7766
                </a>
              </li>
              <li>
                <a href__="mailto:contato@verdeviva.arq.br" className="flex items-center gap-3 text-white/50 hover:text-[#5E8C61] transition-colors text-sm font-body">
                  <Mail className="w-4 h-4 text-[#5E8C61] flex-shrink-0" />
                  contato@verdeviva.arq.br
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/30 text-xs font-body">
            © 2025 Verde Viva Arquitetura. Todos os direitos reservados.
          </p>
          <div className="flex gap-6">
            <a href__="https://verdeviva.arq.br/privacidade" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white/60 text-xs transition-colors">Política de Privacidade</a>
            <a href__="https://verdeviva.arq.br/termos" target="_blank" rel="noopener noreferrer" className="text-white/30 hover:text-white/60 text-xs transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>

    </footer>
  );
}