import React from "react";
import { DOCTORS, CLINIC_INFO } from "../data";
import { Award, GraduationCap, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

export default function Doctors() {
  const handleCTA = (doctorName: string, area: string) => {
    const text = encodeURIComponent(
      `Olá! Estava analisando o site e gostaria de agendar uma consulta de avaliação especificamente com o/a ${doctorName} na área de ${area}.`
    );
    window.open(`https://wa.me/${CLINIC_INFO.whatsapp}?text=${text}`, "_blank");
  };

  return (
    <section className="bg-petrol-50/30 py-24 px-6 border-t border-petrol-100" id="doctors">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-sm font-sans tracking-[0.3em] text-gold-500 font-semibold uppercase mb-4">
            Corpo Clínico Científico
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-petrol-655 font-medium tracking-tight mb-6">
            Liderança e Responsabilidade com Seu Sorriso
          </h2>
          <div className="w-16 h-[2px] bg-gold-400 mx-auto mb-6"></div>
          <p className="font-sans text-base sm:text-lg text-petrol-500/80 font-light leading-relaxed">
            Nossos diretores clínicos acumulam títulos acadêmicos renomados e combinam especializações integradas para planejar e tratar seu caso de forma holística.
          </p>
        </div>

        {/* Doctors Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {DOCTORS.map((doc, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl border border-petrol-130 shadow-[0_5px_30px_rgba(12,46,70,0.02)] p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-start hover:shadow-[0_20px_50px_rgba(12,46,70,0.08)] hover:border-gold-300 transition-all duration-300"
            >
              {/* Doctor portrait layout column */}
              <div className="w-full md:w-2/5 shrink-0 relative overflow-hidden rounded-2xl border border-petrol-100/50 shadow-inner">
                <img
                  src={doc.imageUrl}
                  alt={doc.name}
                  className="w-full h-80 md:h-96 object-cover object-center transform group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* CRO dynamic overlay badge */}
                <div className="absolute top-4 right-4 z-10 bg-petrol-800/80 backdrop-blur-md text-white font-sans text-[10px] font-semibold tracking-wider px-3 py-1 rounded-full border border-white/10 uppercase">
                  {doc.cro}
                </div>

                <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 via-black/30 to-transparent">
                  <p className="text-[10px] sm:text-xs text-white/70 font-sans tracking-wider uppercase font-light">São Carlos - SP</p>
                </div>
              </div>

              {/* Bio and metadata column */}
              <div className="flex-1 text-left flex flex-col justify-between h-full py-2">
                <div>
                  <h3 className="font-serif text-2xl text-petrol-600 font-bold mb-1 group-hover:text-gold-600 transition-colors">
                    {doc.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-gold-500 font-semibold tracking-wide uppercase font-sans mb-4">
                    {doc.role}
                  </p>

                  <div className="h-[1px] bg-petrol-100 my-4" />

                  <p className="font-sans text-xs sm:text-sm text-petrol-500/80 font-light leading-relaxed mb-6">
                    {doc.bio}
                  </p>

                  {/* Core specialties lists */}
                  <div className="mb-6">
                    <h4 className="font-serif text-sm font-semibold text-petrol-600 flex items-center gap-2 mb-3">
                      <Award className="w-4 h-4 text-gold-500 shrink-0" />
                      <span>Foco de Atuação</span>
                    </h4>
                    <ul className="space-y-1.5 text-xs text-petrol-500/70 font-sans font-light">
                      {doc.specialties.map((spec, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Scientific Education lists */}
                  <div className="mb-8">
                    <h4 className="font-serif text-sm font-semibold text-petrol-600 flex items-center gap-2 mb-3">
                      <GraduationCap className="w-4 h-4 text-gold-500 shrink-0" />
                      <span>Formação Acadêmica</span>
                    </h4>
                    <ul className="space-y-2 text-xs text-petrol-500/70 font-sans font-light">
                      {doc.education.map((edu, i) => (
                        <li key={i} className="flex items-start gap-2 leading-tight">
                          <div className="w-1.5 h-1.5 rounded-full bg-gold-400 mt-1 shrink-0" />
                          <span>{edu}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Secure CTAs */}
                <button
                  onClick={() => handleCTA(doc.name, doc.role)}
                  className="w-full text-center bg-transparent border border-petrol-100 group-hover:border-gold-300 hover:bg-gold-500 hover:text-petrol-900 text-petrol-500 hover:font-semibold py-3 rounded-xl text-xs sm:text-sm font-sans tracking-wide transition-all duration-300 cursor-pointer"
                >
                  Agendar com {doc.name.split(" ")[1]}
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
