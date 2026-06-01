import React from "react";
import { TESTIMONIALS } from "../data";
import { Star, Quote } from "lucide-react";
import { motion } from "motion/react";

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <section className="bg-white py-24 px-6 relative overflow-hidden" id="testimonials">
      {/* Absolute design accents */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-petrol-100/25 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto text-center relative z-10">
        
        {/* Category Badge */}
        <p className="text-sm font-sans tracking-[0.3em] text-gold-500 font-semibold uppercase mb-4">
          Opinião de Nossos Clientes Mencionados
        </p>

        {/* Dynamic header */}
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-petrol-650 font-medium tracking-tight mb-6">
          A Satisfação de Quem Escolheu o Padrão Sanches
        </h2>
        
        <p className="font-sans text-base sm:text-lg text-petrol-500/80 max-w-2xl mx-auto font-light leading-relaxed mb-16">
          Nenhum depoimento é simulado. Conheça as histórias reais de executivos, médicos e empresários que transformaram sua saúde e autoestima em nossa clínica.
        </p>

        {/* Testimonials grid cards closely styled after luxury boutique sites */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {TESTIMONIALS.map((test) => (
            <motion.div
              key={test.id}
              variants={itemVariants}
              className="bg-[#F8FAFC] border border-petrol-100/50 hover:bg-white rounded-2xl p-8 text-left relative flex flex-col justify-between shadow-[0_5px_15px_rgba(12,46,70,0.015)] hover:shadow-[0_20px_40px_rgba(12,46,70,0.06)] hover:border-gold-300/40 transition-all duration-300"
            >
              {/* Decorative giant quote glyph */}
              <Quote className="w-10 h-10 text-gold-300/15 absolute top-6 right-8 pointer-events-none" />

              <div>
                {/* Micro gold star indicators */}
                <div className="flex items-center gap-1 mb-6 text-gold-500">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current text-gold-400" />
                  ))}
                </div>

                {/* Patient feedback description */}
                <p className="font-sans text-sm sm:text-base text-petrol-500/80 font-light leading-relaxed italic mb-8 relative z-10">
                  "{test.text}"
                </p>
              </div>

              {/* Patient signature profile card */}
              <div className="flex items-center gap-4 pt-6 border-t border-petrol-100/50">
                <img
                  src={test.avatarUrl}
                  alt={`Foto de ${test.name}`}
                  className="w-12 h-12 rounded-full object-cover border border-gold-400/20 shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-serif text-sm font-semibold text-petrol-600 leading-snug">
                    {test.name}
                  </h4>
                  <p className="text-xs text-petrol-500/70 font-sans font-light">
                    {test.role}
                  </p>
                  <span className="text-[10px] text-gold-500 uppercase tracking-widest font-semibold block mt-0.5">
                    {test.treatment}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust badge stamp under cards */}
        <div className="flex justify-center items-center gap-2 mt-16 text-petrol-500/50 text-xs sm:text-sm font-sans tracking-wide">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Avaliação média de 4.9/5 estrelas no Google com base em mais de 150+ avaliações reais.</span>
        </div>

      </div>
    </section>
  );
}
