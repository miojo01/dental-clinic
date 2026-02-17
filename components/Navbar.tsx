"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Início", href: "#" },
    { name: "Especialidades", href: "#especialidades" },
    { name: "Sobre", href: "#sobre" },
    { name: "Avaliações", href: "#reviews" },
  ];

  return (
    <header className="fixed top-0 w-full z-[100] p-4 md:p-6 flex justify-center">
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-5xl bg-white/80 backdrop-blur-xl border border-white/20 rounded-3xl md:rounded-full px-6 md:px-8 py-3 md:py-4 flex justify-between items-center shadow-lg"
      >
        <div className="flex flex-col">
          <span className="text-[9px] md:text-[10px] font-black tracking-[0.2em] md:tracking-[0.3em] uppercase text-slate-900 leading-none">
            ANA CAROLINA BECHEL
          </span>
          <span className="text-[7px] md:text-[8px] tracking-[0.1em] text-teal-600 font-bold uppercase mt-1">
            Odontologia de Alta Performance
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-teal-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="https://wa.me/5547992463345" 
            className="bg-slate-900 text-white px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-teal-700 transition-all shadow-md"
          >
            Agendar
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-4 right-4 bg-white rounded-3xl p-6 shadow-2xl border border-slate-100 flex flex-col gap-4 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-xs font-bold uppercase tracking-widest text-slate-600 border-b border-slate-50 pb-2"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://wa.me/5547992463345" 
              className="bg-teal-600 text-white text-center py-4 rounded-2xl text-xs font-bold uppercase tracking-widest"
            >
              Agendar Consulta
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};