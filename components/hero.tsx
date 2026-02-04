"use client";

import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight, Truck } from "lucide-react";
import { useEffect, useState } from "react";

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-16 pb-8 px-2 sm:pt-20 sm:pb-0">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/10" />

      {/* Animated lines decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className={`absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent transform -translate-y-36 sm:-translate-y-44 md:-translate-y-52 transition-all duration-1000 ${isLoaded ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`} />
        <div className={`absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent transform translate-y-36 sm:translate-y-44 md:translate-y-52 transition-all duration-1000 delay-200 ${isLoaded ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`} />
        <div className={`absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent transform translate-y-56 sm:translate-y-64 md:translate-y-72 transition-all duration-1000 delay-400 ${isLoaded ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}`} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary mb-8 transition-all duration-700 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}`}>
            <Truck className="w-4 h-4" />
            <span className="text-sm font-medium">
              Logística Integral en Argentina
            </span>
          </div>

          <h1 className={`text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 sm:mb-6 leading-tight text-balance transition-all duration-700 delay-100 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            Movemos Tu Carga.{" "}
            <span className="text-primary block sm:inline">Más Rápido.</span>{" "}
            <span className="text-primary">Más Simple.</span>
          </h1>

          <p className={`text-base sm:text-lg md:text-xl text-muted-foreground mb-8 sm:mb-10 max-w-2xl mx-auto text-pretty transition-all duration-700 delay-200 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            Fletes, mudanzas y transporte refrigerado con atención directa y
            entregas seguras. Tu carga en las mejores manos.
          </p>

          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-300 ${isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <Button
              asChild
              size="lg"
              className="rounded-xl text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto hover:scale-105 hover:shadow-xl hover:shadow-primary/20 transition-all duration-300"
            >
              <a
                href="https://wa.me/5491100000000"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Hablar por WhatsApp
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-xl text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto bg-transparent hover:scale-105 hover:bg-primary/10 transition-all duration-300"
            >
              <a href="#flota">
                Ver Flota
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Truck illustration placeholder - hidden on mobile */}
      <div className={`hidden sm:block absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-5xl opacity-20 pointer-events-none transition-all duration-1000 delay-500 ${isLoaded ? "opacity-20 translate-y-0" : "opacity-0 translate-y-16"}`}>
        <div className="relative h-40 md:h-60">
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-80 h-32 md:w-[500px] md:h-48 border-2 border-primary/40 rounded-t-3xl" />
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 -ml-36 md:-ml-56 w-20 h-16 md:w-32 md:h-24 border-2 border-primary/40 rounded-t-xl" />
          {/* Wheels */}
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 -ml-20 md:-ml-32 w-8 h-8 md:w-12 md:h-12 border-2 border-primary/40 rounded-full" />
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 ml-16 md:ml-24 w-8 h-8 md:w-12 md:h-12 border-2 border-primary/40 rounded-full" />
        </div>
      </div>
    </section>
  );
}
