"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Transporte de carga",
    desc: "Cargas generales con puntualidad y máxima seguridad.",
  },
  {
    title: "Fletes",
    desc: "Traslados urbanos y regionales, rápidos y eficientes.",
  },
  {
    title: "Camión refrigerado",
    desc: "Alimentos y productos sensibles con control térmico.",
  },
  {
    title: "Logística empresarial",
    desc: "Soporte continuo para empresas y comercios.",
  },
];

export default function Services() {
  return (
    <section className="py-20 px-6 md:px-24 bg-slate-50">
      {/* Título */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="mb-12 max-w-2xl"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold">
          Nuestros servicios
        </h2>
        <p className="mt-3 text-slate-600">
          Soluciones pensadas para distintos tipos de carga y necesidades.
        </p>
      </motion.div>

      {/* Slider */}
      <div
        className="
          flex
          gap-6
          overflow-x-auto
          snap-x
          snap-mandatory
          pb-4
          -mx-6 px-6
          md:mx-0 md:px-0
          md:grid md:grid-cols-2
          lg:grid-cols-4
        "
      >
        {services.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="
              min-w-[85%]
              sm:min-w-[60%]
              md:min-w-0
              snap-center
              bg-white
              rounded-2xl
              p-6
              border border-slate-200
              hover:border-blue-300
              hover:shadow-lg
              transition
            "
          >
            <h3 className="text-lg font-semibold">
              {s.title}
            </h3>

            <p className="mt-3 text-slate-600">
              {s.desc}
            </p>

          </motion.div>
        ))}
      </div>
    </section>
  );
}
