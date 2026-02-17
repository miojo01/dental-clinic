"use client";
import { motion } from "framer-motion";
import { Sparkles, Activity, ShieldCheck, HeartPulse } from "lucide-react";

export const Features = () => {
  const services = [
    {
      title: "Estética Dental",
      desc: "Lentes de contato e facetas de resina com planejamento digital.",
      icon: <Sparkles className="text-teal-600" size={24} />,
      className: "md:col-span-2 md:row-span-1"
    },
    {
      title: "Ortodontia",
      desc: "Alinhadores invisíveis de última geração.",
      icon: <Activity className="text-teal-600" size={24} />,
      className: "md:col-span-1 md:row-span-1"
    },
    {
      title: "Implantes",
      desc: "Reabilitação oral com tecnologia alemã guiada.",
      icon: <ShieldCheck className="text-teal-600" size={24} />,
      className: "md:col-span-1 md:row-span-1"
    },
    {
      title: "Prevenção",
      desc: "Check-up preventivo para manter sua saúde bucal em dia.",
      icon: <HeartPulse className="text-teal-600" size={24} />,
      className: "md:col-span-2 md:row-span-1"
    }
  ];

  return (
    <section id="especialidades" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif tracking-tighter text-slate-900"
          >
            Nossa <span className="text-teal-600 italic">Expertise.</span>
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className={`${service.className} bg-white p-10 rounded-[40px] shadow-sm border border-slate-100 flex flex-col justify-between group cursor-pointer hover:shadow-2xl hover:border-teal-100 transition-all duration-500`}
            >
              <div className="mb-8 p-4 bg-slate-50 w-fit rounded-2xl group-hover:bg-teal-50 transition-colors">
                {service.icon}
              </div>
              <div>
                <h4 className="text-2xl font-bold tracking-tighter text-slate-900 mb-4">{service.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};