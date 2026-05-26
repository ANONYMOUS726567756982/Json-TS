/**
 * Footer Component - RubiCafes
 * Design: Brutalismo Digital com Elegância Artesanal
 * - Layout assimétrico com blocos de informação
 * - Tipografia contrastante
 */

import { Facebook, Instagram, Mail, Phone } from "lucide-react";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground grain-texture">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo e descrição */}
          <div className="lg:col-span-2">
            <div className="flex flex-col mb-6">
              <span className="text-5xl font-display font-black leading-none">
                rubi
              </span>
              <span className="text-sm font-accent tracking-widest opacity-80">
                CAETANO
              </span>
            </div>
            <p className="text-primary-foreground/80 font-body text-sm leading-relaxed max-w-md">
              Produtores de café há mais de 20 anos. Micro torrefação de cafés especiais da região do Cerrado Mineiro. Do campo à xícara, com amor e dedicação.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover-shake">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover-shake">
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Links institucionais */}
          <div>
            <h3 className="font-accent text-lg mb-4 tracking-wider">INSTITUCIONAL</h3>
            <ul className="space-y-3 font-body text-sm">
              <li>
                <Link href="/sobre" className="hover:text-accent transition-colors">
                  Quem Somos
                </Link>
              </li>
              <li>
                <Link href="/fazenda" className="hover:text-accent transition-colors">
                  Nossa Fazenda
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-accent transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/como-comprar" className="hover:text-accent transition-colors">
                  Como Comprar
                </Link>
              </li>
              <li>
                <Link href="/politica-entrega" className="hover:text-accent transition-colors">
                  Política de Entrega
                </Link>
              </li>
              <li>
                <Link href="/troca-devolucao" className="hover:text-accent transition-colors">
                  Troca e Devolução
                </Link>
              </li>
            </ul>
          </div>

          {/* Atendimento */}
          <div>
            <h3 className="font-accent text-lg mb-4 tracking-wider">ATENDIMENTO</h3>
            <div className="space-y-4 font-body text-sm">
              <p className="text-primary-foreground/80">
                Segunda a sexta-feira<br />
                das 9h às 17h
              </p>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                <a href="tel:+5534999999999" className="hover:text-accent transition-colors">
                  (34) 99999-9999
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <a href="mailto:contato@rubicafes.com" className="hover:text-accent transition-colors">
                  contato@rubicafes.com
                </a>
              </div>
              <p className="text-primary-foreground/60 text-xs mt-6">
                Avenida Africa, 1190, Tibery<br />
                CEP 38405-096<br />
                Indianópolis - MG
              </p>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-16 pt-8 border-t-2 border-primary-foreground/20">
          <div className="max-w-2xl">
            <h3 className="font-display text-2xl font-bold mb-4">
              Fique por dentro das novidades
            </h3>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Digite seu e-mail"
                className="flex-1 px-4 py-3 bg-primary-foreground/10 border-2 border-primary-foreground/30 text-primary-foreground placeholder:text-primary-foreground/50 focus:border-accent focus:outline-none font-body"
              />
              <button className="px-8 py-3 bg-accent text-accent-foreground font-accent hover:bg-accent/90 transition-colors hover-shake">
                ENVIAR
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t-2 border-primary-foreground/20 text-center text-sm text-primary-foreground/60 font-body">
          <p>© 2026 RubiCafes. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
