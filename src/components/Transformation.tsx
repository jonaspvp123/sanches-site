import React, { useState } from "react";
import { BEFORE_AFTER_CASES, CLINIC_INFO } from "../data";
import { BeforeAfterCase } from "../types";
import { CheckCircle2, ChevronRight, MessageSquare, Quote, Eye } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Transformation() {
  const [activeTab, setActiveTab] = useState(0);
  const currentCase = BEFORE_AFTER_CASES[activeTab];

  const handleCTA = (caseTitle: string) => {
    const text = encodeURIComponent(
      `Olá! Vi o caso de transformação '${caseTitle}' no site e gostaria de saber se meu sorriso pode alcançar um resultado similar.`
    );
    window.open(`https://wa.me/${CLINIC_INFO.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <section className="bg-white py-24 px-6 relative overflow-hidden" id="transformations">
      {/* Decorative vectors */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-petrol-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-sans tracking-[0.3em] text-gold-500 font-semibold uppercase mb-4">
            Galeria de Transformações
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-petrol-650 font-medium tracking-tight mb-6">
            Resultados Reais. Transformações Extraordinárias.
          </h2>
          <div className="w-16 h-[2px] bg-gold-400 mx-auto mb-6"></div>
          <p className="font-sans text-base sm:text-lg text-petrol-500/80 font-light leading-relaxed">
            Nenhuma palavra expressa melhor nosso compromisso com a excelência do que o brilho nos olhos e a alegria no rosto de nossos pacientes reabilitados.
          </p>
        </div>

        {/* Dynamic Selector Tabs - Luxury styled buttons */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-16 max-w-4xl mx-auto">
          {BEFORE_AFTER_CASES.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(index)}
              className={`px-6 py-3.5 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer border ${
                activeTab === index
                  ? "bg-petrol-600 border-gold-400 text-white shadow-md shadow-petrol-600/15"
                  : "bg-[#F4F7F8] hover:bg-petrol-50 border-transparent text-petrol-500"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        {/* Comparative Showroom */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCase.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            {/* Story / Description column (left) */}
            <div className="lg:col-span-5 text-left order-2 lg:order-1">
              <span className="text-xs font-sans tracking-widest text-gold-500 uppercase font-semibold block mb-2">
                Caso Clínico Estudado
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-petrol-600 font-medium tracking-tight mb-6">
                {currentCase.treatment}
              </h3>

              {/* Status Tags */}
              <div className="flex items-center gap-3 mb-8">
                <div className="flex items-center gap-1.5 text-xs text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Resultado Natural</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gold-600 bg-gold-50 px-3 py-1 rounded-full font-semibold">
                  <Eye className="w-3.5 h-3.5" />
                  <span>3D Digital Design</span>
                </div>
              </div>

              {/* Patient quote box */}
              {currentCase.patientComment && (
                <div className="relative bg-petrol-50/50 border-l-4 border-gold-400 p-6 rounded-r-xl mb-8">
                  <Quote className="w-8 h-8 text-gold-300/40 absolute top-3 right-4" />
                  <p className="font-sans text-sm sm:text-base text-petrol-500/80 italic font-light leading-relaxed relative z-10">
                    "{currentCase.patientComment}"
                  </p>
                  <p className="font-sans text-xs text-petrol-500/60 uppercase tracking-wider font-semibold mt-3">
                    — Paciente Verificado, São Carlos/SP
                  </p>
                </div>
              )}

              {/* Personalized Call to Action */}
              <button
                onClick={() => handleCTA(currentCase.title)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-petrol-900 font-sans tracking-wide font-semibold px-8 py-3.5 rounded-xl shadow-md transition-all duration-300 cursor-pointer text-sm"
              >
                <span>Quero um Sorriso Assim</span>
                <ChevronRight className="w-4 h-4 text-petrol-900" />
              </button>
            </div>

            {/* Images layout column - Before/After Comparison cards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 order-1 lg:order-2">
              
              {/* BEFORE Card */}
              <div className="relative group overflow-hidden rounded-2xl border border-petrol-100 shadow-md">
                <div className="absolute top-4 left-4 z-10 bg-petrol-800/80 backdrop-blur-md text-white font-sans text-xs font-semibold px-4 py-1.5 rounded-full tracking-wider uppercase border border-white/10">
                  Antes
                </div>
                {/* Visual filter overlay over the "before" to give premium cosmetic vibe */}
                <div className="absolute inset-0 bg-petrol-500/10 mix-blend-multiply group-hover:opacity-0 transition-opacity" />
                <img
                  src={currentCase.beforeUrl}
                  alt={`Caso clínico antes do tratamento - ${currentCase.title}`}
                  className="w-full h-72 sm:h-80 object-cover transform group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                  <p className="text-[10px] sm:text-xs text-white/70 font-sans tracking-wider uppercase font-light">Diagnóstico clínico inicial</p>
                </div>
              </div>

              {/* AFTER Card with gorgeous gold frame highlights */}
              <div className="relative group overflow-hidden rounded-2xl border-2 border-gold-400 shadow-xl">
                <div className="absolute top-4 left-4 z-10 bg-gradient-to-r from-gold-500 to-gold-400 text-petrol-900 font-sans text-xs font-bold px-4 py-1.5 rounded-full tracking-wider uppercase shadow-[0_2px_10px_rgba(171,142,87,0.3)]">
                  Depois
                </div>
                <img
                  src={currentCase.afterUrl}
                  alt={`Caso clínico depois do tratamento - ${currentCase.title}`}
                  className="w-full h-72 sm:h-80 object-cover transform group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                {/* Glittering particles overlay representation */}
                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-petrol-800/95 via-petrol-800/40 to-transparent">
                  <p className="text-[10px] sm:text-xs text-gold-300 font-sans tracking-wider uppercase font-semibold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Transformação concluída
                  </p>
                </div>
              </div>

            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
