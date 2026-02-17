"use client";
import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";

export const About = () => {
  return (
    <section id="sobre" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-teal-50 rounded-[60px] -z-10" />
          <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden shadow-2xl border-[1px] border-slate-100 bg-slate-50">
            {/* Foto Oficial da Dra. Ana Carolina Bechel vinda da pasta public */}
            <img 
              src="/dra1.png" 
              alt="Dra. Ana Carolina Bechel"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="absolute -bottom-10 -right-10 bg-slate-900 text-white p-10 rounded-full w-40 h-40 flex items-center justify-center text-center shadow-2xl">
            <p className="text-[10px] font-bold uppercase tracking-widest leading-tight">Referência em <br/> Canoinhas</p>
          </div>
        </motion.div>

        <div>
          <span className="text-teal-600 font-bold tracking-[0.3em] uppercase text-[10px] mb-6 block">A Doutora</span>
          <h3 className="text-6xl font-serif tracking-tighter text-slate-900 mb-8 leading-[0.9]">
            Dra. Ana Carolina <br/> <span className="text-teal-600 italic">Bechel</span>
          </h3>
          <p className="text-slate-500 text-lg leading-relaxed mb-10">
            Dra. Ana Carolina Bechel traz para Canoinhas uma abordagem que une a precisão tecnológica ao acolhimento humanizado. Sua missão é proporcionar uma experiência de bem-estar completa para cada paciente através da odontologia de alta performance.
          </p>
          
          <div className="grid grid-cols-2 gap-8 border-t border-slate-100 pt-10">
            <div className="flex flex-col gap-2">
              <GraduationCap className="text-teal-600" size={24} />
              <p className="font-bold text-slate-900 uppercase tracking-widest text-[10px]">Especialista em Estética</p>
            </div>
            <div className="flex flex-col gap-2">
              <MapPin className="text-teal-600" size={24} />
              <p className="font-bold text-slate-900 uppercase tracking-widest text-[10px]">Atuação em Canoinhas</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};