"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="
            fixed inset-0 z-[100]
            flex items-center justify-center
            bg-gradient-to-br
            from-slate-900
            via-blue-950
            to-slate-900
            overflow-hidden
          "
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* Glow decorativo */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 0.15 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="
              absolute
              w-[60vw] h-[60vw]
              max-w-[500px] max-h-[500px]
              rounded-full
              bg-blue-600
              blur-3xl
            "
          />

          {/* Contenido */}
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-10 text-center"
          >
            {/* Logo */}
            <motion.img
              src="/fletes-san-jose.png"
              alt="Fletes San José"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="
                w-44 h-44
                md:w-56 md:h-56
                mx-auto
                mb-10
                drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]
              "
            />



            {/* Nombre */}
            <div className="text-white text-3xl md:text-4xl font-extrabold tracking-wide">
              Fletes San José
            </div>

            {/* Claim */}
            <div className="mt-2 text-slate-400 text-sm uppercase tracking-[0.3em]">
              Transporte & Logística
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
