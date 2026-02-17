"use client";
import { motion, useScroll, useTransform } from "framer-motion";

export const Hero = () => {
  const { scrollY } = useScroll();
  const textY = useTransform(scrollY, [0, 500], [0, 150]);
  const imageScale = useTransform(scrollY, [0, 500], [1, 1.1]);

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-white">
      {/* Tipografia de Fundo */}
      <motion.div 
        style={{ y: textY }}
        className="absolute inset-0 flex items-center justify-center z-0 select-none pointer-events-none"
      >
        <h1 className="text-[22vw] font-black text-slate-50 tracking-tighter uppercase leading-none text-center">
          Bechel<br/>Odonto
        </h1>
      </motion.div>

      <div className="relative z-10 w-full max-w-7xl px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col items-start">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3 mb-8">
            <div className="h-[1px] w-12 bg-teal-500" />
            <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-teal-600">Canoinhas • SC</span>
          </motion.div>

          <h2 className="text-6xl md:text-[7rem] font-serif tracking-tighter leading-[0.85] text-slate-900 mb-10">
            A ciência <br/> da <span className="text-teal-600 italic">estética.</span>
          </h2>

          <p className="text-slate-500 text-lg max-w-sm leading-relaxed mb-12">
            Elevando o padrão da odontologia através de tecnologia avançada e um olhar artístico.
          </p>

          <button className="group relative px-10 py-5 bg-slate-900 text-white rounded-full font-bold text-xs uppercase tracking-widest overflow-hidden transition-all hover:pr-14">
            <a href="https://wa.me/5547992463345">
              <span className="relative z-10">Marcar Avaliação</span>
              <span className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all">→</span>
            </a>
          </button>
        </div>

        {/* Card com Foto de um Sorriso (Resultado) */}
        <motion.div 
          style={{ scale: imageScale }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          className="relative aspect-[4/5] md:aspect-square"
        >
          <div className="relative h-full w-full rounded-[40px] overflow-hidden border-[1px] border-slate-100 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=2000&auto=format&fit=crop" 
              alt="Sorriso Perfeito"
              className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};