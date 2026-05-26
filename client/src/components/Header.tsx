/**
 * Header Component - RubiCafes
 * Design: Brutalismo Digital com Elegância Artesanal
 * - Tipografia expressiva com Playfair Display para logo
 * - Contraste dramático entre elementos
 * - Navegação horizontal clean
 */

import { ShoppingCart, Search, Menu, X } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Banner de frete grátis */}
      <div className="bg-primary text-primary-foreground py-2 text-center text-sm font-accent">
        FRETE GRÁTIS PARA SUL, SUDESTE E CENTRO OESTE ACIMA DE R$250
      </div>

      {/* Header principal */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b-4 border-primary">
        <div className="container">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex flex-col items-start group">
              <span className="text-4xl font-display font-black text-primary leading-none tracking-tight hover-shake">
                rubi
              </span>
              <span className="text-xs font-accent text-foreground/60 tracking-widest -mt-1">
                CAETANO
              </span>
            </Link>

            {/* Navegação Desktop */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/" className="font-body font-medium text-foreground hover:text-primary transition-colors">
                CAFÉS
              </Link>
              <Link href="/kits" className="font-body font-medium text-foreground hover:text-primary transition-colors">
                KITS
              </Link>
              <Link href="/equipamentos" className="font-body font-medium text-foreground hover:text-primary transition-colors">
                EQUIPAMENTOS
              </Link>
              <Link href="/sobre" className="font-body font-medium text-foreground hover:text-primary transition-colors">
                SOBRE
              </Link>
              <Link href="/contato" className="font-body font-medium text-foreground hover:text-primary transition-colors">
                CONTATO
              </Link>
            </nav>

            {/* Ações */}
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="hover-shake">
                <Search className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover-shake relative">
                <ShoppingCart className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs font-accent w-5 h-5 rounded-full flex items-center justify-center">
                  0
                </span>
              </Button>
              
              {/* Menu Mobile */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t-2 border-primary bg-background">
            <nav className="container py-6 flex flex-col gap-4">
              <Link href="/" className="font-body font-medium text-lg text-foreground hover:text-primary transition-colors">
                CAFÉS
              </Link>
              <Link href="/kits" className="font-body font-medium text-lg text-foreground hover:text-primary transition-colors">
                KITS
              </Link>
              <Link href="/equipamentos" className="font-body font-medium text-lg text-foreground hover:text-primary transition-colors">
                EQUIPAMENTOS
              </Link>
              <Link href="/sobre" className="font-body font-medium text-lg text-foreground hover:text-primary transition-colors">
                SOBRE
              </Link>
              <Link href="/contato" className="font-body font-medium text-lg text-foreground hover:text-primary transition-colors">
                CONTATO
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
