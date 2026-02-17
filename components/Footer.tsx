"use client";
import { motion } from "framer-motion";
import { Instagram, MessageCircle, ArrowUp } from "lucide-react";

export const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-white py-20 border-t border-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          {/* Branding */}
          <div className="flex flex-col">
            <span className="text-[12px] font-black tracking-[0.4em] uppercase text-slate-900 leading-none">
              Dra. Ana Carolina Bechel
            </span>
            <span className="text-[10px] tracking-[0.1em] text-teal-600 font-bold uppercase mt-2">
              Odontologia de Alta Performance em Canoinhas
            </span>
          </div>

          {/* Redes e Topo */}
          <div className="flex items-center gap-10">
            <a href="https://www.instagram.com/dentista.anacarolinabechel/" className="text-slate-400 hover:text-teal-600 transition-colors">
              <Instagram size={20} />
            </a>
            <button 
              onClick={scrollToTop}
              className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
            >
              Voltar ao topo 
              <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Créditos e Links Finais */}
        <div className="mt-20 pt-8 border-t border-slate-50 flex flex-col md:flex-row justify-between gap-6">
          <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest">
            © 2026 Todos os direitos reservados.
          </p>
          <p className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">
            Desenvolvido por <a href="" className="hover:text-teal-500 transition-colors">Leonardo Batschauer</a>
          </p>
        </div>
      </div>

      {/* Botão de WhatsApp Flutuante com Pulsação */}
      <motion.a
        href="https://wa.me/5547992463345"
        target="_blank"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 z-[100] bg-green-500 text-white p-5 rounded-full shadow-[0_20px_50px_rgba(34,197,94,0.3)] group"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute inset-0 bg-green-500 rounded-full -z-10"
        />
        <MessageCircle size={28} />
        {/* Tooltip Lateral */}
        <span className="absolute right-20 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest py-2 px-4 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
          Falar com a Dra. Ana
        </span>
      </motion.a>
    </footer>
  );
};