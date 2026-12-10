'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, MessageCircle, PhoneCall, Flame } from 'lucide-react';

export function GabinetesCtaBanner() {
  const [showQuickMenu, setShowQuickMenu] = useState(false);

  return (
    <section id="gabinetes-cta-banner" className="py-10 sm:py-12 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-900/20 group bg-slate-950">
          {/* Fondo Fotográfico Ultra Nítido (Parte superior del gabinete amarillo inflamable) */}
          <Image
            src="/images/gabinetes-presentation-hd.png"
            alt="Contención que resiste el fuego, seguridad que protege la vida"
            fill
            quality={100}
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-[65%_22%] scale-105 group-hover:scale-110 transition-transform duration-700 ease-out opacity-55"
          />

          {/* Degradado Oscuro Corporativo */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/75 to-slate-950/85 pointer-events-none" />

          {/* Detalle Curvo Verde Esmeralda en la Esquina Superior Derecha */}
          <div className="absolute top-0 right-0 w-24 h-24 sm:w-28 sm:h-28 bg-[#1fb844] rounded-bl-full translate-x-8 -translate-y-8 pointer-events-none shadow-lg transition-transform duration-500 group-hover:scale-110" />

          {/* Contenido del Banner */}
          <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-10 lg:px-14 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
            
            {/* Izquierda: Ícono Circular + Frase Principal */}
            <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-5 sm:gap-6 flex-1">
              {/* Ícono Blanco Circular con Anillo Pulsante */}
              <div className="relative shrink-0">
                <span className="animate-ping absolute inset-0 rounded-full bg-emerald-400/40" />
                <div className="relative w-16 h-16 rounded-full bg-white shadow-xl border-2 border-emerald-400/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <ShieldCheck className="w-8 h-8 text-[#1fa33f] stroke-[2.2]" />
                </div>
              </div>

              <div className="space-y-1.5 max-w-2xl">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-emerald-400">
                  <Flame className="w-3.5 h-3.5" />
                  <span>Seguridad Industrial Certificada · FM / OSHA / NFPA 30</span>
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-white font-display tracking-tight leading-snug drop-shadow">
                  &ldquo;Contención que resiste el fuego, seguridad que protege la vida.&rdquo;
                </h3>
              </div>
            </div>

            {/* Derecha: Botón Moderno Interactivo Contáctenos */}
            <div className="relative shrink-0 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setShowQuickMenu(!showQuickMenu)}
                className="px-8 py-4 rounded-2xl bg-[#112416] hover:bg-[#1fa33f] text-white font-bold text-sm sm:text-base border border-emerald-500/50 hover:border-emerald-300 shadow-xl shadow-black/40 hover:shadow-emerald-500/30 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2.5 cursor-pointer"
              >
                <span>Contáctenos</span>
                <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${showQuickMenu ? 'rotate-90' : ''}`} />
              </button>

              <a
                href="https://wa.me/573105742204?text=Hola%2C%20solicito%20informaci%C3%B3n%20sobre%20Gabinetes%20de%20Seguridad%20SOGA"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-white/10 hover:bg-emerald-500 text-white border border-white/20 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 shadow-lg"
                title="Escribir por WhatsApp"
                aria-label="Escribir por WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Barra Desplegable Interactiva de Contacto Rápido */}
          {showQuickMenu && (
            <div className="relative z-10 px-6 pb-6 sm:px-10 lg:px-14 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="rounded-2xl bg-black/65 backdrop-blur-md border border-emerald-500/30 p-4 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs sm:text-sm font-semibold text-emerald-100">
                  ¿Cómo deseas recibir tu asesoría y cotización de gabinetes?
                </span>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href="#contact"
                    onClick={() => setShowQuickMenu(false)}
                    className="text-xs font-bold px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                  >
                    Ir al Formulario Web
                  </a>
                  <a
                    href="https://wa.me/573105742204?text=Hola%2C%20quiero%20cotizar%20Gabinetes%20de%20Seguridad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 transition-colors flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                    <span>WhatsApp Comercial</span>
                  </a>
                  <a
                    href="tel:+573165321122"
                    className="text-xs font-bold px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 transition-colors flex items-center gap-1.5"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                    <span>316 5321122</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
