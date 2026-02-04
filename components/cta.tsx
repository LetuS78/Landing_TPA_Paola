import { Button } from "@/components/ui/button";
import { MessageCircle, Phone } from "lucide-react";

export function CTA() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-indigo-50/50 via-background to-slate-100/50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-foreground mb-4 sm:mb-6 text-balance">
            ¿Listo para mover tu carga?
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground mb-8 sm:mb-10">
            Contáctanos ahora y recibe una cotización en minutos. Sin
            compromisos.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6 sm:mb-8">
            <Button
              asChild
              size="lg"
              className="rounded-xl text-base sm:text-lg px-8 sm:px-10 py-6 sm:py-7 w-full sm:w-auto"
            >
              <a
                href="https://wa.me/5491100000000"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Contactar Ahora
              </a>
            </Button>
          </div>

          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Phone className="w-4 h-4" />
            <span>+54 11 0000-0000</span>
          </div>
        </div>
      </div>
    </section>
  );
}
