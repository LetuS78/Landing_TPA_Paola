"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="
        relative
        min-h-[90vh]
        flex
        items-center
        px-6 md:px-24
        bg-gradient-to-br
        from-slate-900
        via-blue-950
        to-slate-800
        text-white
        overflow-hidden
      "
    >
      {/* Logo decorativo con parallax */}
      <motion.img
        src="/fletes-san-jose.png"
        alt="Fletes San José"
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 0.04, scale: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        className="
          absolute
          right-[-20%] md:right-[-10%]
          top-1/2
          -translate-y-1/2
          w-[140vw] md:w-[900px]
          max-w-none
          pointer-events-none
          select-none
        "
      />

      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1 },
        }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-3xl"
      >
        {/* Título */}
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="
            text-4xl md:text-6xl
            font-extrabold
            leading-tight
            font-[var(--font-poppins)]
          "
        >
          Movemos lo que importa
          <span className="block mt-3 text-blue-300 font-semibold">
            rápido, seguro y sin rodeos
          </span>
        </motion.h1>

        {/* Descripción */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mt-6 max-w-xl text-lg text-slate-300"
        >
          Mudanzas, cargas generales y transporte refrigerado.
          Operamos en todo el GBA con flota propia y atención directa.
        </motion.p>

        {/* Botones */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            href="https://wa.me/5491150967819"
            className="
              bg-blue-600
              hover:bg-blue-700
              text-white
              px-8 py-4
              rounded-xl
              font-semibold
              transition
              shadow-lg
              hover:shadow-xl
              text-center
            "
          >
            Cotizá por WhatsApp
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            href="tel:+541150967819"
            className="
              border border-white/30
              hover:bg-white/10
              px-8 py-4
              rounded-xl
              transition
              text-center
            "
          >
            Llamanos ahora
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
