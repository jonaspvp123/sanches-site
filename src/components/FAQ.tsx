import React, { useState } from "react";
import { FAQS, CLINIC_INFO } from "../data";
import { ChevronDown, HelpCircle, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleCTA = () => {
    const text = encodeURIComponent(
      "Olá! Vi o FAQ do site e gostaria de fazer uma pergunta adicional sobre os tratamentos odontológicos."
    );
    window.open(`https://wa.me/${CLINIC_INFO.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <section className="bg-white py-24 px-6 relative overflow-hidden" id="faq">
      {/* Background design elements */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-petrol-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        
        {/* Category Header */}
        <p className="text-sm font-sans tracking-[0.3em] text-gold-500 font-semibold uppercase mb-4">
          Esclarecimentos & Transparência
        </p>

        {/* Title */}
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-petrol-650 font-medium tracking-tight mb-6">
          Dúvidas Frequentes de Clínicas Premium
        </h2>
        
        <p className="font-sans text-base sm:text-lg text-petrol-500/80 max-w-xl mx-auto font-light leading-relaxed mb-16">
          Preparamos respostas claras, transparentes e cientificamente embasadas para resolver suas dúvidas com a máxima facilidade.
        </p>

        {/* Dynamic Accordion list */}
        <div className="space-y-4 mb-16 text-left">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.id}
                className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? "bg-[#FAFBFD] border-gold-300 shadow-sm"
                    : "bg-[#F8FAFC] border-petrol-100/60 hover:border-petrol-200"
                }`}
              >
                {/* Accordion trigger line */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-4">
                    <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? "text-gold-500" : "text-petrol-400"}`} />
                    <span className="font-serif text-base sm:text-lg text-petrol-600 font-semibold pr-4">
                      {faq.question}
                    </span>
                  </div>
                  <div
                    className={`w-8 h-8 rounded-full bg-white flex items-center justify-center border border-petrol-100 shrink-0 transform transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-gold-500 border-gold-300" : "text-petrol-400"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Accordion collapsable panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-6 pt-0 ml-9 border-t border-petrol-100/40 mt-1">
                        <p className="font-sans text-sm sm:text-base text-petrol-500/80 font-light leading-relaxed py-4">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Question prompt CTA Box */}
        <div className="p-8 rounded-2xl bg-petrol-50 border border-petrol-100/70 inline-flex flex-col sm:flex-row items-center gap-6 text-left max-w-2xl mx-auto w-full justify-between shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shrink-0 border border-gold-300/20 shadow-sm text-gold-500">
              <MessageSquare className="w-6 h-6 text-gold-400" />
            </div>
            <div>
              <h4 className="font-serif text-lg text-petrol-600 font-bold">Ainda possui dúvidas específicas?</h4>
              <p className="font-sans text-xs sm:text-sm text-petrol-500/60 font-light mt-0.5">Nossa concierge está online no WhatsApp agora para auxiliar você.</p>
            </div>
          </div>
          <button
            onClick={handleCTA}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-petrol-900 font-sans tracking-wide font-semibold px-6 py-3 rounded-xl text-sm transition-all duration-300 cursor-pointer"
          >
            Conversar Online
          </button>
        </div>

      </div>
    </section>
  );
}
