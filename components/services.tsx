"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Transporte de carga",
    desc: "Cargas generales con puntualidad y seguridad.",
  },
  {
    title: "Fletes y vans",
    desc: "Soluciones ágiles para traslados urbanos y regionales.",
  },
  {
    title: "Camión refrigerado",
    desc: "Ideal para alimentos y productos sensibles.",
  },
  {
    title: "Logística empresarial",
    desc: "Soporte a empresas con necesidades recurrentes.",
  },
];

export default function Services() {
  return (
    <section className="py-20 px-6 md:px-24">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="text-3xl font-bold mb-10"
      >
        Nuestros servicios
      </motion.h2>

      <div className="grid gap-6 md:grid-cols-2">
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="bg-white border border-slate-200 rounded-2xl p-6"
          >
            <h3 className="font-semibold text-lg">{s.title}</h3>
            <p className="mt-2 text-slate-600">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
