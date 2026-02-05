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
        "fixed top-0 inset-x-0 z-50 transition-all",
        scrolled
          ? "bg-slate-900/90 backdrop-blur border-b border-white/10"
          : "bg-transparent"
      )}
    >
      <div className="h-16 px-6 md:px-24 flex items-center justify-between text-white">
        {/* Logo placeholder */}
        <span className="font-bold tracking-wide">
          TPA PAOLA
        </span>

        {/* Claim */}
        <span className="hidden sm:block text-sm text-slate-300">
          Flota propia · Atención directa
        </span>
      </div>
    </header>
  );
}
