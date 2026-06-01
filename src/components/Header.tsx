import React, { useState, useEffect } from "react";
import { CLINIC_INFO } from "../data";
import { Phone, Calendar, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const menuItems = [
    { label: "Início", action: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
    { label: "Tratamentos", action: () => scrollToSection("treatments") },
    { label: "Resultados", action: () => scrollToSection("transformations") },
    { label: "Diferenciais", action: () => scrollToSection("differentials") },
    { label: "Médicos", action: () => scrollToSection("doctors") },
    { label: "Dúvidas", action: () => scrollToSection("faq") }
  ];

  const handleWhatsappCTA = () => {
    const text = encodeURIComponent(
      "Olá! Vi o site premium da clínica e gostaria de agendar uma avaliação odontológica personalizada."
    );
    window.open(`https://wa.me/${CLINIC_INFO.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-petrol-600/90 backdrop-blur-md shadow-lg border-b border-gold-400/20 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo / Brand Name */}
        <div 
          className="flex flex-col cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <div className="flex items-center gap-2">
            <span className="font-serif text-xl sm:text-2xl tracking-widest text-gold-300 font-bold uppercase">
              Sanches
            </span>
            <div className="h-4 w-[1px] bg-gold-400/50"></div>
            <span className="font-sans text-xs sm:text-sm tracking-widest text-white/90 font-light uppercase">
              Odontologia
            </span>
          </div>
          <p className="text-[9px] tracking-[0.2em] text-white/60 font-sans font-light uppercase mt-0.5">
            & Harmonização Facial
          </p>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {menuItems.map((item, index) => (
            <button
              key={index}
              onClick={item.action}
              className="text-sm font-sans tracking-wider text-white/85 hover:text-gold-300 transition-colors duration-200 cursor-pointer font-medium relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold-400 after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-4">
          <a
            href={`tel:${CLINIC_INFO.phone.replace(/\D/g, "")}`}
            className="flex items-center gap-2 text-white/80 hover:text-gold-300 transition-colors duration-200 text-xs sm:text-sm font-sans"
          >
            <Phone className="w-4 h-4 text-gold-400" />
            <span className="font-medium">{CLINIC_INFO.whatsappFormatted}</span>
          </a>
          <button
            onClick={handleWhatsappCTA}
            className="bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-petrol-800 font-sans tracking-wider font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-full shadow-[0_4px_12px_rgba(171,142,87,0.25)] hover:shadow-[0_6px_20px_rgba(171,142,87,0.4)] transition-all duration-300 cursor-pointer"
          >
            Agendar Avaliação
          </button>
        </div>

        {/* Mobile Hamburger Trigger */}
        <div className="flex items-center gap-3 sm:hidden">
          <button
            onClick={handleWhatsappCTA}
            className="bg-gold-500 hover:bg-gold-400 text-petrol-800 font-semibold p-2 rounded-full cursor-pointer"
            aria-label="Agendar via WhatsApp"
          >
            <Calendar className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white hover:text-gold-300 p-2 cursor-pointer"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 w-full bg-petrol-700/95 backdrop-blur-lg border-b border-gold-400/20 shadow-xl lg:hidden overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {menuItems.map((item, index) => (
                <button
                  key={index}
                  onClick={item.action}
                  className="text-left text-lg font-sans tracking-wide text-white/90 hover:text-gold-300 transition-colors py-1 cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
              
              <div className="h-[1px] bg-white/10 my-2"></div>
              
              <div className="flex flex-col gap-4">
                <a
                  href={`tel:${CLINIC_INFO.phone.replace(/\D/g, "")}`}
                  className="flex items-center gap-3 text-white/80 hover:text-gold-300 text-sm font-sans"
                >
                  <Phone className="w-5 h-5 text-gold-400" />
                  <span>Fale conosco: {CLINIC_INFO.whatsappFormatted}</span>
                </a>
                <button
                  onClick={handleWhatsappCTA}
                  className="w-full text-center bg-gradient-to-r from-gold-500 to-gold-400 text-petrol-800 font-sans tracking-wider font-semibold py-3 rounded-full shadow-md cursor-pointer"
                >
                  Agendar no WhatsApp
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
