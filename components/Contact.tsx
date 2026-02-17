"use client";
import { motion } from "framer-motion";
import { MapPin, Clock, MessageCircle } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contato" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="bg-slate-900 rounded-[32px] md:rounded-[60px] overflow-hidden shadow-2xl flex flex-col md:flex-row">
          
          {/* Text Content */}
          <div className="flex-1 p-8 md:p-20 z-10 order-2 md:order-1">
            <h3 className="text-3xl md:text-5xl font-serif text-white mb-8 md:mb-12 tracking-tighter">
              Estamos em <br className="hidden md:block"/> <span className="text-teal-400 italic">Canoinhas.</span>
            </h3>

            <div className="space-y-8 md:space-y-10">
              <div className="flex items-start gap-4 md:gap-6">
                <div className="bg-teal-500/10 p-3 md:p-4 rounded-xl md:rounded-2xl text-teal-400 shrink-0">
                  <MapPin size={20} className="md:w-6 md:h-6" />
                </div>
                <div>
                  <p className="text-teal-500 font-bold uppercase tracking-[0.2em] text-[9px] md:text-[10px] mb-1 md:mb-2">Localização</p>
                  <p className="text-white text-base md:text-lg leading-snug">R. Virgílio Trevisani, 877<br/>Jardim Esperança, Canoinhas - SC</p>
                </div>
              </div>

              <div className="flex items-start gap-4 md:gap-6">
                <div className="bg-teal-500/10 p-3 md:p-4 rounded-xl md:rounded-2xl text-teal-400 shrink-0">
                  <Clock size={20} className="md:w-6 md:h-6" />
                </div>
                <div>
                  <p className="text-teal-500 font-bold uppercase tracking-[0.2em] text-[9px] md:text-[10px] mb-1 md:mb-2">Horários</p>
                  <p className="text-white text-base md:text-lg">Segunda a Sexta<br/>13:00 às 17:30</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/5547992463345"
              target="_blank"
              className="mt-10 md:mt-16 w-full md:w-auto inline-flex items-center justify-center gap-4 bg-teal-500 text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold uppercase tracking-widest text-[10px] md:text-xs shadow-xl shadow-teal-500/20 hover:bg-teal-400 transition-all"
            >
              <MessageCircle size={18} />
              Agendar via WhatsApp
            </a>
          </div>

          {/* Map Container */}
          <div className="w-full h-[300px] md:h-auto md:flex-1 bg-slate-800 grayscale hover:grayscale-0 transition-all duration-1000 order-1 md:order-2">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3587.2755250495333!2d-50.4031942!3d-26.1675168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94e70db24772f0f7%3A0x88d1934321966a78!2sDentista%20Ana%20Carolina%20Bechel!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};