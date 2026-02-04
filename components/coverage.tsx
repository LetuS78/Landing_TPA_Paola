"use client";

import { MapPin, Building, Route } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const areas = [
  {
    icon: Building,
    title: "Ciudad",
    description: "Cobertura completa en CABA",
  },
  {
    icon: MapPin,
    title: "Área Metropolitana",
    description: "Gran Buenos Aires y alrededores",
  },
  {
    icon: Route,
    title: "Rutas Regionales",
    description: "Conexión con principales ciudades",
  },
];

export function Coverage() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="cobertura" className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-10 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-primary text-sm font-medium uppercase tracking-wider">
            Cobertura
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 text-balance">
            Donde nos necesites
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {areas.map((area, index) => (
            <div
              key={area.title}
              className={`flex flex-col items-center text-center group cursor-pointer transition-all duration-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: isVisible ? `${index * 150}ms` : "0ms" }}
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <area.icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                {area.title}
              </h3>
              <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">{area.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
