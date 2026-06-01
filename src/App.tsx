import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Authority from "./components/Authority";
import Treatments from "./components/Treatments";
import Transformation from "./components/Transformation";
import Differentials from "./components/Differentials";
import Testimonials from "./components/Testimonials";
import Doctors from "./components/Doctors";
import FAQ from "./components/FAQ";
import CTASection from "./components/CTASection";
import Footer from "./components/Footer";
import { CLINIC_INFO } from "./data";
import { MessageCircle } from "lucide-react";

export default function App() {
  const handleFloatingWhatsapp = () => {
    const text = encodeURIComponent(
      "Olá! Estou navegando no site da Sanches Odontologia e gostaria de falar com a recepção para agendar uma avaliação."
    );
    window.open(`https://wa.me/${CLINIC_INFO.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <div className="min-h-screen bg-[#FDFEFE] text-petrol-800 font-sans selection:bg-gold-200 selection:text-petrol-800 overflow-x-hidden antialiased">
      {/* 1. Header (Frosted glass floating menu) */}
      <Header />

      <main>
        {/* 2. Hero Section impactante */}
        <Hero />

        {/* 3. Sessão de autoridade */}
        <Authority />

        {/* 4. Principais tratamentos */}
        <Treatments />

        {/* 5. Sessão de transformação (Antes e Depois slider) */}
        <Transformation />

        {/* 6. Diferenciais */}
        <Differentials />

        {/* 7. Depoimentos premium */}
        <Testimonials />

        {/* 8. Sobre os doutores */}
        <Doctors />

        {/* 9. FAQ inteligente */}
        <FAQ />

        {/* 10. CTA final forte */}
        <CTASection />
      </main>

      {/* 11. Rodapé premium com mapa integrado */}
      <Footer />

      {/* Persistent Floating Luxury Concierge WhatsApp Indicator */}
      <div className="fixed bottom-6 right-6 z-40 hidden sm:block">
        <button
          onClick={handleFloatingWhatsapp}
          className="group flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-emerald-400 text-white p-3.5 pl-5 rounded-full shadow-[0_8px_30px_rgba(16,185,129,0.35)] hover:shadow-[0_12px_45px_rgba(16,185,129,0.5)] transform hover:-translate-y-1 transition-all duration-300 cursor-pointer"
        >
          <div className="flex flex-col text-right">
            <span className="text-[10px] leading-none uppercase tracking-widest text-white/70 font-semibold">Fale com nossa</span>
            <span className="text-xs font-semibold leading-tight mt-0.5">Concierge Online</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <MessageCircle className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-300" />
          </div>
        </button>
      </div>

      {/* Core Mobile floating button */}
      <button
        onClick={handleFloatingWhatsapp}
        className="fixed bottom-6 right-6 z-40 sm:hidden bg-emerald-500 text-white p-4 rounded-full shadow-lg cursor-pointer hover:bg-emerald-400 active:scale-95 transition-all"
        aria-label="Falar no WhatsApp"
      >
        <MessageCircle className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
