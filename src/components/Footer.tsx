import React from "react";
import { CLINIC_INFO } from "../data";
import { MapPin, Phone, Mail, Clock, Instagram, Send, Star } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-petrol-900 border-t border-white/10 text-white pt-20 pb-10 relative z-10" id="footer">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
        
        {/* Column 1: Brand & Presentation (lg:col-span-4) */}
        <div className="lg:col-span-4 flex flex-col justify-between text-left">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="font-serif text-2xl tracking-widest text-gold-300 font-bold uppercase">
                Sanches
              </span>
              <div className="h-4 w-[1px] bg-gold-400/50"></div>
              <span className="font-sans text-sm tracking-widest text-white/90 font-light uppercase">
                Odontologia
              </span>
            </div>
            <p className="text-xs tracking-[0.2em] text-white/60 font-sans font-light uppercase mb-6">
              & Harmonização Facial
            </p>
            <p className="font-sans text-sm text-white/70 leading-relaxed font-light mb-8 max-w-sm">
              Referência odontológica de elite em São Carlos/SP e região. Unindo tecnologia alemã em diagnóstico 3D com atendimento focado no bem-estar e na hotelaria de alto padrão.
            </p>
          </div>

          {/* Social Icons inside Footer */}
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/sanches.odontologia"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold-500 hover:text-petrol-900 transition-all duration-300 flex items-center justify-center border border-white/10 text-white cursor-pointer"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href={`https://wa.me/${CLINIC_INFO.whatsapp}?text=Ol%C3%A1%21`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold-500 hover:text-petrol-900 transition-all duration-300 flex items-center justify-center border border-white/10 text-white cursor-pointer"
              aria-label="WhatsApp"
            >
              <Send className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Column 2: Main Contact details (lg:col-span-4) */}
        <div className="lg:col-span-4 text-left">
          <h3 className="font-serif text-lg text-gold-300 font-semibold uppercase tracking-wider mb-6">
            Informaçoes de Contato
          </h3>

          <ul className="space-y-6">
            {/* Address */}
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 text-gold-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="font-sans text-xs text-white/50 uppercase tracking-widest font-semibold mb-1">Localização</p>
                <a
                  href={CLINIC_INFO.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm text-white/80 hover:text-gold-300 leading-snug transition-colors"
                >
                  {CLINIC_INFO.address}
                </a>
              </div>
            </li>

            {/* Direct Phones */}
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 text-gold-400 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <p className="font-sans text-xs text-white/50 uppercase tracking-widest font-semibold mb-1">Telefone & Whatsapp</p>
                <div className="flex flex-col">
                  <a
                    href={`tel:${CLINIC_INFO.phone.replace(/\D/g, "")}`}
                    className="font-sans text-sm text-white/80 hover:text-gold-300 transition-colors"
                  >
                    Fixo: {CLINIC_INFO.phone}
                  </a>
                  <a
                    href={`https://wa.me/${CLINIC_INFO.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-sm text-gold-300 hover:text-gold-400 font-medium transition-colors mt-0.5"
                  >
                    WhatsApp: {CLINIC_INFO.whatsappFormatted}
                  </a>
                </div>
              </div>
            </li>

            {/* Business Hours */}
            <li className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 text-gold-400 shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-sans text-xs text-white/50 uppercase tracking-widest font-semibold mb-1">Horário de Funcionamento</p>
                <p className="font-sans text-sm text-white/85 leading-relaxed font-light">
                  {CLINIC_INFO.hours}
                </p>
              </div>
            </li>
          </ul>
        </div>

        {/* Column 3: Beautiful Interactive Location Map (lg:col-span-4) */}
        <div className="lg:col-span-4 text-left">
          <h3 className="font-serif text-lg text-gold-300 font-semibold uppercase tracking-wider mb-6">
            Como Chegar
          </h3>

          {/* Styled real Google maps iframe to give unmatched premium touch */}
          <div className="w-full h-56 rounded-2xl overflow-hidden border border-white/10 shadow-lg relative bg-white/5 group">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3698.8145290687113!2d-47.8924619!3d-22.0116817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94b877239fdbbfd3%3A0xe54e36d4dfba1519!2sAv.%20Carlos%20Botelho%2C%201950%20-%20Centro%2C%20S%C3%A3o%20Carlos%20-%20SP%2C%2013560-250!5e0!3m2!1spt-BR!2sbr!4v1717273300000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "contrast(1.1) brightness(0.9) saturate(0.9)" }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer"
              title="Google Maps - Sanches Odontologia"
              className="opacity-80 group-hover:opacity-100 transition-opacity duration-300"
            />
          </div>

          <p className="text-[11px] font-sans text-white/40 mt-3 text-right">
            Dispomos de vagas reservadas para pacientes na frente da clínica.
          </p>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/50 font-sans font-light">
        <div className="text-center md:text-left mb-4 md:mb-0">
          <p>© {currentYear} Sanches Odontologia & Harmonização Facial. Todos os direitos reservados.</p>
          <p className="mt-1 text-[10px] text-white/30">Diretores Clínicos: Dr. Thiago O. Sanches (CRO-SP 89.245) | Dra. Vanessa R. Sanches (CRO-SP 94.312)</p>
        </div>
        
        <div className="flex items-center gap-6">
          <a href="#" className="hover:text-gold-300 transition-colors">Políticas de Privacidade</a>
          <a href="#" className="hover:text-gold-300 transition-colors">Termos de Uso</a>
        </div>
      </div>
    </footer>
  );
}
