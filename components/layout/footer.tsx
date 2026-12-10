import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8 border-t border-brand-forest/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 pb-12 border-b border-brand-forest/40">
          {/* Col 1: Brand & Mission */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-14 rounded-2xl overflow-hidden bg-white p-1 border border-white/20 shadow-md flex items-center justify-center">
                <Image
                  src="/images/logo.jpg"
                  alt="Mascota Oficial Tienda Soga"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="text-2xl font-black tracking-tight font-display text-white">
                TIENDA SOGA<span className="text-brand-gold">.</span>
              </span>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              Líderes en soluciones ambientales, biofilia arquitectónica, energía solar, tratamiento de aguas y seguridad laboral en Colombia.
            </p>
            <div className="pt-2 text-xs text-brand-emerald font-semibold uppercase tracking-wider">
              ✦ Empresa Certificada ISO 14001 Medio Ambiente
            </div>
          </div>

          {/* Col 2: Línea de Servicios SOGA */}
          <div>
            <h4 className="text-base font-bold text-white uppercase tracking-wider mb-4 border-b border-brand-forest/60 pb-2">
              Línea de Servicios SOGA
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li>
                <Link href="/servicios/sg-sst-seguridad-salud-laboral" className="hover:text-brand-emerald transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
                  SG-SST - Seguridad y Salud Laboral
                </Link>
              </li>
              <li>
                <Link href="/servicios/limpieza-verde" className="hover:text-brand-emerald transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
                  Limpieza Verde
                </Link>
              </li>
              <li>
                <Link href="/servicios/tratamiento-de-aguas" className="hover:text-brand-emerald transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
                  Tratamiento de Aguas
                </Link>
              </li>
              <li>
                <Link href="/servicios/energia-solar-paneles-kits" className="hover:text-brand-emerald transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
                  Energía Solar (Paneles & Kits)
                </Link>
              </li>
              <li>
                <Link href="/servicios/reciclaje-bioingenieria" className="hover:text-brand-emerald transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
                  Reciclaje & Bioingeniería
                </Link>
              </li>
              <li>
                <Link href="/servicios/canecas-inoxidables" className="hover:text-brand-emerald transition-colors flex items-center gap-1.5 pl-3 text-xs text-brand-gold/90">
                  <ArrowRight className="w-3 h-3 text-brand-gold" />
                  Canecas Inoxidables
                </Link>
              </li>
              <li>
                <Link href="/servicios/contencion" className="hover:text-brand-emerald transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
                  Contención & Montajes
                </Link>
              </li>
              <li>
                <Link href="/servicios/gabinetes-seguridad" className="hover:text-brand-emerald transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
                  Gabinetes de Seguridad
                </Link>
              </li>
              <li>
                <Link href="/servicios/linternas-antiexplosion-fulton" className="hover:text-brand-emerald transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
                  Linternas Antiexplosión Fulton
                </Link>
              </li>
              <li>
                <Link href="/servicios/absorbentes-para-derrames" className="hover:text-brand-emerald transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
                  Absorbentes para Derrames
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Enlaces Rápidos & Contacto Directo */}
          <div>
            <h4 className="text-base font-bold text-white uppercase tracking-wider mb-4 border-b border-brand-forest/60 pb-2">
              Contacto & Sede
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-300 mb-5">
              <li>
                <Link href="/#nosotros" className="hover:text-brand-emerald transition-colors">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link href="/#process" className="hover:text-brand-emerald transition-colors">
                  Tienda de Productos & Soluciones
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-brand-emerald transition-colors">
                  Contáctenos & Cotización
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-brand-gold font-medium hover:underline">
                  Portal de Gestión Interna (Admin)
                </Link>
              </li>
            </ul>

            <div className="space-y-2 text-xs text-gray-300 pt-2 border-t border-brand-forest/40">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                <span>PBX: 601 9142100 • Cel: 316 5321122</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                <span>Ventas@electromanfer.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                <span>Calle 2 No. 25A- 55 BOGOTA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
