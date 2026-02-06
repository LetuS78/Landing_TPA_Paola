"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-slate-900/90 backdrop-blur border-b border-white/10 shadow-lg shadow-black/10"
          : "bg-transparent"
      )}
    >
      {/* Barra superior */}
      <div
        className={clsx(
          "absolute top-0 left-0 h-[2px] bg-blue-400 transition-all duration-500",
          scrolled ? "w-full opacity-100" : "w-0 opacity-0"
        )}
      />

      <div className="h-20 md:h-24 px-6 md:px-24 flex items-center justify-between text-white">
        {/* Marca tipográfica */}
        <div className="flex flex-col leading-none">
          <span className="text-lg md:text-xl font-extrabold tracking-wide">
            Fletes San José
          </span>
          <span className="text-xs md:text-sm text-blue-300 tracking-wide">
            Transporte & Logística
          </span>
        </div>

        {/* Lado derecho */}
        <div className="flex items-center gap-6">
          <span className="hidden sm:block text-sm text-slate-300 hover:text-white transition">
            Atención directa · Flota propia
          </span>

          <a
            href="#tel:+5491150967819"
            className="
              hidden md:inline-flex
              items-center
              text-sm
              text-blue-300
              hover:text-white
              transition
            "
          >
            Solicitar presupuesto →
          </a>
        </div>
      </div>
    </header>
  );
}
