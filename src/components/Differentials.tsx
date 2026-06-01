import React from "react";
import { DIFFERENTIALS, CLINIC_INFO } from "../data";
import { DynamicIcon } from "./IconMapper";
import { Sparkles, Calendar } from "lucide-react";
import { motion } from "motion/react";

export default function Differentials() {
  const handleCTA = () => {
    const text = encodeURIComponent(
      "Olá! Gostaria de agendar uma consulta de avaliação e conhecer a estrutura moderna de vocês em São Carlos."
    );
    window.open(`https://wa.me/${CLINIC_INFO.whatsapp}?text=${text}`, "_blank");
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 15 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <section className="bg-petrol-700 py-24 px-6 relative overflow-hidden" id="differentials">
      {/* Decorative radial gradients representing advanced technology rays */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_bottom_left,rgba(171,142,87,0.1),transparent_40%)]" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold-400/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto text-center relative z-10">
        
        {/* Category Label */}
        <p className="text-sm font-sans tracking-[0.3em] text-gold-300 font-semibold uppercase mb-4">
          Inovação e Tecnologia Odontológica
        </p>

        {/* Section Heading */}
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white font-medium tracking-tight mb-6">
          Por que somos a preferência da classe executiva?
        </h2>
        
        <p className="font-sans text-base sm:text-lg text-white/70 max-w-2xl mx-auto font-light leading-relaxed mb-16">
          Estrutura completa projetada no conceito boutique odontológico, integrando segurança de nível internacional, velocidade diagnóstica e conforto inigualável.
        </p>

        {/* Dynamic differential cards showcase */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {DIFFERENTIALS.map((diff, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-petrol-600/50 backdrop-blur-md rounded-2xl p-8 border border-white/10 hover:border-gold-400/40 shadow-lg text-left group transition-all duration-300"
            >
              {/* Gold light burst animation on hover */}
              <div className="w-12 h-12 rounded-xl bg-gold-500/10 text-gold-300 border border-gold-300/20 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gold-500 group-hover:text-petrol-900 transition-all duration-300">
                <DynamicIcon name={diff.iconName} className="w-6 h-6" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl font-bold text-white mb-3 group-hover:text-gold-300 transition-colors">
                {diff.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-sm sm:text-base text-white/70 font-light leading-relaxed">
                {diff.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick CTA banner at the bottom of differentials */}
        <div className="inline-flex flex-col sm:flex-row items-center gap-6 p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md max-w-4xl mx-auto text-left w-full justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gold-400/10 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-gold-400" />
            </div>
            <div>
              <h4 className="font-serif text-lg text-white font-semibold">Gostaria de conhecer o nosso consultório?</h4>
              <p className="font-sans text-xs sm:text-sm text-white/60 font-light mt-0.5">Agende um café gourmet e conheça toda a nossa estrutura 3D presencialmente.</p>
            </div>
          </div>
          <button
            onClick={handleCTA}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-petrol-900 font-sans tracking-wide font-semibold px-6 py-3 rounded-full text-sm transition-all duration-300 cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-petrol-900" />
            Solicitar Visita Guiada
          </button>
        </div>

      </div>
    </section>
  );
}
