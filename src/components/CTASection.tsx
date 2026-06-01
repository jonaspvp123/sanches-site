import React from "react";
import { CLINIC_INFO } from "../data";
import { Calendar, Phone, Sparkles, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export default function CTASection() {
  const handleCTA = () => {
    const text = encodeURIComponent(
      "Olá! Vi o encerramento do site premium da Sanches Odontologia e desejo garantir minha vaga para consulta de avaliação neste mês."
    );
    window.open(`https://wa.me/${CLINIC_INFO.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <section className="relative py-28 px-6 bg-petrol-800 text-white overflow-hidden text-center">
      {/* Immersive radial glow representation to create high luxury style */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(171,142,87,0.12),transparent_60%)]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gold-400/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Floating badge ornament */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
          <Sparkles className="w-4 h-4 text-gold-300 animate-spin" style={{ animationDuration: "6s" }} />
          <span className="font-sans text-xs text-gold-300 uppercase tracking-[0.25em] font-semibold">
            Vagas Exclusivas Mensais Limitadas
          </span>
        </div>

        {/* Big persuasive heading */}
        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-tight mb-8">
          Seu Novo Sorriso <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-200 to-gold-400 italic">Começa Hoje</span>
        </h2>
        
        {/* Supporting text */}
        <p className="font-sans text-base sm:text-lg md:text-xl text-white/80 max-w-2xl font-light leading-relaxed mb-12">
          Não adie mais o prazer de sorrir livremente e se alimentar com total segurança. Agende agora sua consulta de diagnóstico avançado em nossa unidade de São Carlos.
        </p>

        {/* Over-sized gorgeous golden button requested */}
        <div className="group relative p-1.5 bg-gradient-to-r from-gold-500 via-gold-300 to-gold-400 rounded-full inline-block mb-10 w-full sm:w-auto">
          <button
            onClick={handleCTA}
            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-petrol-800 group-hover:bg-transparent text-white group-hover:text-petrol-900 font-sans tracking-widest font-bold uppercase text-sm sm:text-base px-10 py-5 rounded-full transition-all duration-300 cursor-pointer shadow-xl group-hover:shadow-[0_8px_35px_rgba(171,142,87,0.45)]"
          >
            <Calendar className="w-5 h-5 text-gold-400 group-hover:text-petrol-900 group-hover:scale-110 transition-all duration-300" />
            Agendar Minha Avaliação no WhatsApp
          </button>
        </div>

        {/* Security / Quality items below button */}
        <div className="flex flex-wrap justify-center items-center gap-8 text-white/60 text-xs uppercase tracking-[0.15em] font-sans">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Biossegurança Nível 100%</span>
          </div>
          <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span>Equipe de Especialistas CRO/SP</span>
          </div>
          <div className="h-4 w-[1px] bg-white/10 hidden sm:block" />
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-gold-400" />
            <span>Retorno de Atendimento em 5m</span>
          </div>
        </div>

      </div>
    </section>
  );
}
