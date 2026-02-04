"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Truck, Package, Snowflake } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const vehicles = [
  {
    icon: Package,
    name: "Van de Flete",
    capacity: "Hasta 1.5 ton",
    features: ["Reparto urbano", "Última milla", "Entregas rápidas"],
    color: "from-indigo-50 to-slate-50",
  },
  {
    icon: Truck,
    name: "Camión de Carga",
    capacity: "Hasta 8 ton",
    features: ["Mudanzas medianas", "Paletizado", "Carga general"],
    color: "from-slate-100 to-indigo-50",
  },
  {
    icon: Snowflake,
    name: "Camión Refrigerado",
    capacity: "Hasta 5 ton",
    features: ["Cadena de frío", "Alimentos frescos", "Control de temperatura"],
    color: "from-blue-50 to-slate-50",
  },
];

export function Fleet() {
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
    <section ref={sectionRef} id="flota" className="py-10 sm:py-12 md:py-16 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-8 sm:mb-10 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-primary text-xs sm:text-sm font-medium uppercase tracking-wider">
            Nuestra Flota
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-2 sm:mt-3 text-balance">
            Vehículos para cada necesidad
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {vehicles.map((vehicle, index) => (
            <Card
              key={vehicle.name}
              className={`group bg-card border-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2 transition-all duration-500 rounded-2xl overflow-hidden ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`}
              style={{ transitionDelay: isVisible ? `${index * 150}ms` : "0ms" }}
            >
              <CardContent className="p-0">
                {/* Vehicle icon area */}
                <div
                  className={`relative h-32 sm:h-40 bg-gradient-to-br ${vehicle.color} flex items-center justify-center overflow-hidden`}
                >
                  <vehicle.icon className="w-16 h-16 sm:w-20 sm:h-20 text-primary/60 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-card/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-3 sm:mb-4 gap-2">
                    <h3 className="text-lg sm:text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                      {vehicle.name}
                    </h3>
                    <Badge
                      variant="secondary"
                      className="bg-primary/10 text-primary border-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300 text-xs shrink-0"
                    >
                      {vehicle.capacity}
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {vehicle.features.map((feature, featureIndex) => (
                      <span
                        key={feature}
                        className="text-xs px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-secondary text-secondary-foreground group-hover:bg-primary/10 transition-colors duration-300"
                        style={{ transitionDelay: `${featureIndex * 50}ms` }}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
