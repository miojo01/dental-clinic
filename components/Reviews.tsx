"use client";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export const Reviews = () => {
  const testimonials = [
    {
      name: "Juliana Mendes",
      text: "A Dra. Ana Carolina transformou meu sorriso com as lentes de contato. O cuidado dela em Canoinhas é incomparável.",
      role: "Paciente de Estética"
    },
    {
      name: "Marcos Silveira",
      text: "Incrível como a tecnologia que ela usa facilita tudo. Fiz um implante e não senti absolutamente nada. Recomendo!",
      role: "Paciente de Reabilitação"
    },
    {
      name: "Fernanda Costa",
      text: "Atendimento humanizado de verdade. Estava com receio, mas a Dra. me passou uma confiança enorme desde a primeira consulta.",
      role: "Paciente de Prevenção"
    }
  ];

  return (
    <section id="reviews" className="py-32 bg-[#F8F8F7] border-y border-slate-100/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center justify-center p-3 bg-teal-50 rounded-full text-teal-600 mb-6"
          >
            <Quote size={20} fill="currentColor" />
          </motion.div>
          <h3 className="text-5xl font-serif tracking-tighter text-slate-900">
            Histórias que <span className="text-teal-600 italic">inspiram.</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[40px] shadow-[0_10px_40px_rgba(0,0,0,0.03)] border border-slate-100 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-teal-500 text-teal-500" />
                  ))}
                </div>
                <p className="text-slate-600 italic leading-relaxed mb-8">
                  "{item.text}"
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm uppercase tracking-widest">{item.name}</h4>
                <p className="text-teal-600 text-[10px] font-bold uppercase mt-1 tracking-tighter">{item.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Badge Google Reviews Style */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-2">
            <span className="font-black text-4xl text-slate-900 tracking-tighter">5.0</span>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="fill-yellow-400 text-yellow-400" />
              ))}
            </div>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Avaliações no Google em Canoinhas</p>
        </motion.div>
      </div>
    </section>
  );
};