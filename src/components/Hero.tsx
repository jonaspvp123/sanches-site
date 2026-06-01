import React from "react";
import { CLINIC_INFO } from "../data";
import { Calendar, Award, Sparkles, Cpu, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  const handleCTA = (message: string) => {
    const text = encodeURIComponent(message);
    window.open(`https://wa.me/${CLINIC_INFO.whatsapp}?text=${text}`, "_blank");
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-petrol-800 pt-28 pb-16 overflow-hidden">
      {/* Background cinematic image and multi-layer gradient overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1920&q=80"
          alt="Consultório Odontológico Premium Sanches"
          className="w-full h-full object-cover object-center opacity-30 transform scale-105 filter blur-[1px]"
          referrerPolicy="no-referrer"
        />
        {/* Deep blue color mask */}
        <div className="absolute inset-0 bg-gradient-to-t from-petrol-800 via-petrol-700/80 to-petrol-800/95" />
        {/* Soft gold glowing spot */}
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-gold-400/5 rounded-full blur-[120px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Persuasive copy and CTAs */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 text-left"
        >
          {/* Tagline */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
            <span className="font-sans text-xs sm:text-sm text-gold-300 uppercase tracking-[0.25em] font-medium">
              Odontologia Estética de Elite
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-serif text-4xl sm:text-5xl md:text-6xl text-white font-medium tracking-tight leading-[1.1] mb-6"
          >
            Transformamos <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-200 to-gold-400 font-normal italic">Sorrisos</span>.<br />
            Elevamos <span className="relative">Vidas<span className="absolute bottom-1.5 left-0 w-full h-[2px] bg-gold-500/40"></span></span>.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-base sm:text-lg md:text-xl text-white/80 max-w-2xl font-light leading-relaxed mb-10"
          >
            Tecnologia avançada, atendimento humanizado e tratamentos odontológicos de excelência em São Carlos. Sinta o conforto de uma clínica planejada para o seu bem-estar.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <button
              onClick={() => handleCTA("Olá! Desejo agendar uma consulta de avaliação para alinhar meu sorriso.")}
              className="group flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-petrol-900 font-sans tracking-wide font-semibold px-8 py-4 rounded-full shadow-[0_4px_20px_rgba(171,142,87,0.3)] hover:shadow-[0_8px_30px_rgba(171,142,87,0.5)] transition-all duration-300 cursor-pointer text-sm sm:text-base"
            >
              <Calendar className="w-5 h-5 text-petrol-900 transition-transform group-hover:scale-110" />
              Agendar Avaliação
            </button>
            <button
              onClick={() => handleCTA("Olá! Gostaria de conversar com a recepção para tirar dúvidas sobre tratamentos.")}
              className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-white font-sans tracking-wide font-semibold px-8 py-4 rounded-full border border-white/20 hover:border-gold-300/50 transition-all duration-300 cursor-pointer text-sm sm:text-base backdrop-blur-sm"
            >
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              Falar no WhatsApp
            </button>
          </motion.div>

          {/* Horizontal Stamps with high refinement */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-8 border-t border-white/10"
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/20">
                <Award className="w-5 h-5 text-gold-300" />
              </div>
              <div>
                <p className="font-serif text-lg font-bold text-white leading-none">25 Anos</p>
                <p className="font-sans text-xs text-white/60 uppercase tracking-widest mt-0.5">de experiência</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/20">
                <Cpu className="w-5 h-5 text-gold-300" />
              </div>
              <div>
                <p className="font-serif text-lg font-bold text-white leading-none">Tecnologia 3D</p>
                <p className="font-sans text-xs text-white/60 uppercase tracking-widest mt-0.5">planejamento digital</p>
              </div>
            </div>

            <div className="flex items-center gap-3 col-span-2 sm:col-span-1">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gold-500/10 border border-gold-500/20">
                <Sparkles className="w-5 h-5 text-gold-300" />
              </div>
              <div>
                <p className="font-serif text-lg font-bold text-white leading-none">Implantes</p>
                <p className="font-sans text-xs text-white/60 uppercase tracking-widest mt-0.5">estética integrada</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right column: Graphic visualization Card (Virtual Concierge) representing tech/modernism */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 20, delay: 0.4 }}
          className="lg:col-span-5 h-full"
        >
          <div className="relative group p-1 bg-gradient-to-b from-white/10 to-transparent rounded-2xl">
            {/* Elegant glass interactive card representing Sao Carlos high society preference */}
            <div className="relative z-10 bg-petrol-700/60 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-[0_20px_50px_rgba(2.7,9,14,0.5)]">
              {/* Doctor Status Header */}
              <div className="flex items-center justify-between mb-6 pb-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=150&q=80"
                      alt="Dr. Thiago Sanches"
                      className="w-12 h-12 rounded-full object-cover border-2 border-gold-400"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-petrol-700"></span>
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-white">Consultório Sanches</h4>
                    <p className="text-xs text-gold-300 font-sans">Disponível em São Carlos/SP</p>
                  </div>
                </div>
                <div className="px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
                  <span className="text-[10px] text-emerald-400 font-sans uppercase tracking-widest font-semibold">Online</span>
                </div>
              </div>

              <h3 className="font-serif text-lg text-white font-medium mb-4">Por que nos escolher para seu tratamento?</h3>
              
              <ul className="space-y-4 mb-8 text-white/80">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-gold-400 mt-0.5 shrink-0" />
                  <span className="text-sm font-sans font-light">Diagnóstico preciso por Scanner digital oral 3D.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-gold-400 mt-0.5 shrink-0" />
                  <span className="text-sm font-sans font-light">Sedação consciente para procedimentos sem ansiedade.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-gold-400 mt-0.5 shrink-0" />
                  <span className="text-sm font-sans font-light">Especialistas com doutorado e pós-graduação internacional.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-gold-400 mt-0.5 shrink-0" />
                  <span className="text-sm font-sans font-light">Localização privilegiada com estacionamento privativo.</span>
                </li>
              </ul>

              {/* Instant Concierge Request */}
              <div className="bg-white/5 rounded-xl p-4 border border-white/5 text-center mb-6">
                <p className="text-[11px] uppercase tracking-[0.15em] text-white/60 mb-1">Próximo horário disponível para avaliação:</p>
                <p className="font-serif text-base text-gold-300 font-medium">Amanhã, período da tarde</p>
              </div>

              <button
                onClick={() => handleCTA("Olá! Gostaria de agendar uma consulta no próximo horário disponível.")}
                className="w-full text-center bg-transparent border border-gold-300/40 hover:border-gold-300 hover:bg-gold-500 hover:text-petrol-900 text-gold-300 font-sans tracking-wider font-semibold py-3 rounded-lg text-sm transition-all duration-300 cursor-pointer"
              >
                Garantir Atendimento Exclusivo
              </button>
            </div>

            {/* Glowing frame ornament */}
            <div className="absolute inset-0 bg-gradient-to-tr from-gold-500/10 via-transparent to-transparent rounded-2xl pointer-events-none -z-10 group-hover:opacity-100 transition-opacity" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
