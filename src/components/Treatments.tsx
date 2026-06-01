import React, { useState } from "react";
import { TREATMENTS, CLINIC_INFO } from "../data";
import { Treatment } from "../types";
import { DynamicIcon } from "./IconMapper";
import { Sparkles, Check, X, Calendar, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Treatments() {
  const [activeTreatment, setActiveTreatment] = useState<Treatment | null>(null);

  const handleCTA = (treatmentTitle: string) => {
    const text = encodeURIComponent(
      `Olá! Estava analisando os tratamentos da clínica e gostaria de agendar uma consulta de avaliação para entender mais sobre ${treatmentTitle}.`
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 90, damping: 18 }
    }
  };

  return (
    <section className="bg-petrol-50/50 py-24 px-6 border-y border-petrol-100" id="treatments">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-sans tracking-[0.3em] text-gold-500 font-semibold uppercase mb-4">
            Especialidades Médicas & Estéticas
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-petrol-650 font-medium tracking-tight mb-6">
            O Sorriso de Alto Padrão que Você Merece
          </h2>
          <div className="w-16 h-[2px] bg-gold-400 mx-auto mb-6"></div>
          <p className="font-sans text-base sm:text-lg text-petrol-500/80 font-light leading-relaxed">
            Unimos odontologia funcional e estética avançada sob os mais estritos preceitos de beleza natural e tecnologia digital. Selecione uma terapia para se aprofundar.
          </p>
        </div>

        {/* Treatments Cards Grids */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {TREATMENTS.map((treatment) => (
            <motion.div
              key={treatment.id}
              variants={itemVariants}
              className="group relative bg-white border border-petrol-100/60 p-8 rounded-2xl shadow-[0_4px_24px_rgba(12,46,70,0.02)] hover:shadow-[0_20px_40px_rgba(12,46,70,0.06)] hover:border-gold-300 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-xl bg-petrol-50 text-petrol-500 flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300">
                  <DynamicIcon name={treatment.iconName} className="w-6 h-6" />
                </div>

                {/* Treatment Title */}
                <h3 className="font-serif text-xl text-petrol-600 font-bold mb-3 tracking-wide leading-tight group-hover:text-gold-600 transition-colors">
                  {treatment.title}
                </h3>

                {/* Short Desc */}
                <p className="font-sans text-sm sm:text-base text-petrol-500/70 font-light leading-relaxed mb-6">
                  {treatment.shortDescription}
                </p>
              </div>

              {/* Action Trigger */}
              <button
                onClick={() => setActiveTreatment(treatment)}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-600 hover:text-gold-700 transition-colors mt-4 self-start cursor-pointer group/btn"
              >
                <span>Saiba Mais</span>
                <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          ))}
        </motion.div>

        {/* Drawer / Modal Overlay */}
        <AnimatePresence>
          {activeTreatment && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Darkened blur background */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveTreatment(null)}
                className="absolute inset-0 bg-petrol-800/80 backdrop-blur-md"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                transition={{ type: "spring", duration: 0.4 }}
                className="relative bg-white max-w-2xl w-full rounded-2xl shadow-[0_25px_60px_rgba(0,0,0,0.3)] overflow-hidden z-10 border border-gold-400/20"
              >
                {/* Decorative border line */}
                <div className="h-2 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600" />

                {/* Close Button */}
                <button
                  onClick={() => setActiveTreatment(null)}
                  className="absolute top-6 right-6 text-petrol-500/50 hover:text-petrol-500 hover:rotate-90 transition-all p-1.5 rounded-full hover:bg-petrol-50 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="p-8 sm:p-10">
                  {/* Category Stamp */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold-100/50 text-gold-600 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Tratamento Premium</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-2xl sm:text-3xl text-petrol-600 font-medium mb-4">
                    {activeTreatment.title}
                  </h3>

                  {/* Detail paragraph */}
                  <p className="font-sans text-sm sm:text-base text-petrol-500/80 font-light leading-relaxed mb-6">
                    {activeTreatment.fullDescription}
                  </p>

                  {/* Key Benefits title */}
                  <h4 className="font-serif text-lg text-petrol-600 font-bold mb-4">
                    Benefícios e Diferenciais:
                  </h4>

                  {/* Bullet Benefits List */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {activeTreatment.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-petrol-500/70">
                        <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="font-sans font-light leading-snug">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Action buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button
                      onClick={() => {
                        handleCTA(activeTreatment.title);
                        setActiveTreatment(null);
                      }}
                      className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-petrol-900 font-sans tracking-wide font-semibold py-3.5 rounded-xl shadow-md transition-all duration-300 cursor-pointer text-sm"
                    >
                      <Calendar className="w-4 h-4 text-petrol-900" />
                      Agendar Consulta de Avaliação
                    </button>
                    <button
                      onClick={() => setActiveTreatment(null)}
                      className="px-6 py-3.5 border border-petrol-100 hover:bg-petrol-550 mr-0 border-petrol-100 hover:bg-neutral-50 rounded-xl text-petrol-500 font-sans font-medium text-sm transition-all duration-300 cursor-pointer text-center"
                    >
                      Fechar Detalhes
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
        
      </div>
    </section>
  );
}
