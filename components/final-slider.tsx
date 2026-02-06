"use client";

import { motion } from "framer-motion";

const slides = [
  {
    title: "Cobertura regional",
    desc: "Operamos en CABA, Gran Buenos Aires y zonas regionales.",
  },
  {
    title: "Beneficios",
    desc: "Flota propia, atención directa y seguimiento personalizado.",
  },
  {
    title: "¿Listo para coordinar tu envío?",
    desc: "Respondemos rápido y sin vueltas.",
    cta: true,
  },
];

export default function FinalSlider() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="bg-slate-900 text-white py-20"
    >
      {/* Mobile */}
      <div className="md:hidden overflow-x-auto px-6">
        <div className="flex gap-4 snap-x snap-mandatory">
          {slides.map((s, i) => (
            <motion.div
              key={i}
              whileTap={{ scale: 0.96 }}
              className="min-w-[85%] snap-center bg-slate-800 rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold">{s.title}</h3>
              <p className="mt-4 text-slate-300">{s.desc}</p>

              {s.cta && (
                <a
                  href="https://wa.me/5491150967819"
                  className="mt-6 inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold"
                >
                  Cotizá por WhatsApp
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Desktop */}
      <div className="hidden md:grid grid-cols-3 gap-6 px-24">
        {slides.map((s, i) => (
          <div
            key={i}
            className="bg-slate-800 rounded-2xl p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-2xl font-bold">{s.title}</h3>
              <p className="mt-4 text-slate-300">{s.desc}</p>
            </div>

            {s.cta && (
              <a
                href="https://wa.me/5490000000000"
                className="mt-6 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold text-center"
              >
                Cotizá por WhatsApp
              </a>
            )}
          </div>
        ))}
      </div>
    </motion.section>
  );
}
