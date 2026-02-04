"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Truck, MessageCircle } from "lucide-react";

const navLinks = [
  { href: "#flota", label: "Flota" },
  { href: "#cobertura", label: "Cobertura" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-lg shadow-background/20"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6">
        <div
          className={`grid grid-cols-3 items-center transition-all duration-300 ${
            isScrolled ? "py-3" : "py-4 sm:py-5"
          }`}
        >
          {/* Logo - Izquierda */}
          <div className="flex justify-start">
            <a href="#" className="flex items-center gap-2.5 text-foreground group">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg shadow-primary/25">
                <Truck className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl tracking-tight group-hover:text-primary transition-colors duration-300">
                Transporte Paola
              </span>
            </a>
          </div>

          {/* Navegación - Centro perfecto */}
          <div className="hidden md:flex justify-center">
            <div className="flex items-center bg-secondary/40 rounded-full px-1.5 py-1.5 border border-border/30 backdrop-blur-sm">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="relative px-8 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-300 group"
                >
                  <span className="relative z-10">{link.label}</span>
                  <span className="absolute inset-0 bg-primary/20 rounded-full scale-0 group-hover:scale-100 transition-transform duration-300 ease-out" />
                  <span className="absolute inset-0 bg-primary/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </a>
              ))}
            </div>
          </div>

          {/* CTA - Derecha */}
          <div className="hidden md:flex justify-end">
            <Button
              asChild
              className="rounded-full px-6 hover:scale-105 hover:shadow-xl hover:shadow-primary/25 transition-all duration-300 group"
            >
              <a
                href="https://wa.me/5491100000000"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform duration-300" />
                Contactar
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex justify-end col-span-2">
            <button
              type="button"
              className="text-foreground p-2 rounded-xl hover:bg-secondary transition-colors duration-200"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMobileMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-background/95 backdrop-blur-xl border-t border-border">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-200 py-3 px-4 rounded-xl font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button asChild className="rounded-xl w-full mt-2">
              <a
                href="https://wa.me/5491100000000"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-4 h-4 mr-2" />
                Contactar por WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
