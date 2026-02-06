"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      className="bg-black text-slate-400 text-sm py-8 px-6 md:px-24"
    >
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <span>
          © {new Date().getFullYear()} Fletes San José · Transporte y logística
        </span>

        <span className="text-slate-500">
          Flota propia · Atención directa
        </span>
      </div>
    </motion.footer>
  );
}
