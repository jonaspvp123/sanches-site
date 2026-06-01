import React from "react";
import { AUTHORITY_CARDS } from "../data";
import { DynamicIcon } from "./IconMapper";
import { motion } from "motion/react";

export default function Authority() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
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
    <section className="bg-white py-24 px-6 relative overflow-hidden" id="about">
      {/* Decorative clean geometry background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-petrol-100/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto text-center relative z-10">
        {/* Subtle Section Label */}
        <p className="text-sm font-sans tracking-[0.3em] text-gold-500 font-semibold uppercase mb-4">
          Nossa Trajetória de Sucesso
        </p>

        {/* Section Title */}
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-petrol-600 font-medium tracking-tight mb-6">
          Excelência em Odontologia há mais de <span className="text-gold-500 font-normal italic">25 anos</span>
        </h2>

        {/* Short persuasive intro paragraph */}
        <p className="font-sans text-base sm:text-lg text-petrol-500/80 max-w-3xl mx-auto font-light leading-relaxed mb-16">
          Em São Carlos/SP, a clínica Sanches é sinônimo de odontologia estético-funcional sob medida. Aliamos a ciência de vanguarda internacional com acolhimento caloroso para que sua experiência seja impecável do início ao fim.
        </p>

        {/* Authority cards grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {AUTHORITY_CARDS.map((card, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group relative bg-[#F9FBFC] hover:bg-white p-8 rounded-2xl border border-petrol-100 shadow-[0_4px_20px_rgba(12,46,70,0.02)] hover:shadow-[0_15px_35px_rgba(12,46,70,0.08)] transition-all duration-300 transform hover:-translate-y-1 text-left"
            >
              {/* Top gradient indicator */}
              <div className="absolute top-0 left-0 w-0 h-[3px] bg-gradient-to-r from-gold-500 to-gold-400 transition-all duration-300 group-hover:w-full rounded-t-2xl" />

              {/* Icon container */}
              <div className="w-14 h-14 rounded-2xl bg-gold-100/40 border border-gold-300/30 flex items-center justify-center text-gold-500 mb-6 group-hover:scale-110 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300">
                <DynamicIcon name={card.iconName} className="w-7 h-7" />
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl text-petrol-600 font-semibold mb-3 group-hover:text-gold-600 transition-colors">
                {card.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-sm sm:text-base text-petrol-500/70 font-light leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
