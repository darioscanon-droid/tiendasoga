'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  PhoneCall,
  ArrowRight,
  Copy,
  Check,
  MessageCircle,
  Calendar,
  Sparkles,
  Maximize2,
  X,
} from 'lucide-react';

export function TratamientoAguasCitaBanner() {
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const [showQuickOptions, setShowQuickOptions] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const handleCopy = (num: string) => {
    navigator.clipboard?.writeText(num.replace(/\s+/g, ''));
    setCopiedPhone(num);
    setTimeout(() => setCopiedPhone(null), 2000);
  };

  return (
    <div className="relative rounded-3xl bg-[#edf2ea] border border-emerald-900/10 shadow-2xl overflow-hidden group transition-all duration-500 hover:shadow-emerald-900/15">
      {/* Ola Verde Orgánica Derecha (SVG Responsivo) */}
      <div className="hidden md:block absolute top-0 right-0 bottom-0 w-[44%] pointer-events-none z-0">
        <svg
          viewBox="0 0 400 320"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M70,0 C30,60 110,120 55,190 C20,235 65,280 95,320 L400,320 L400,0 Z"
            fill="none"
            stroke="#d4e4d6"
            strokeWidth="2"
          />
          <path
            d="M85,0 C45,60 125,120 70,190 C35,235 80,280 110,320 L400,320 L400,0 Z"
            fill="#00b422"
            className="transition-all duration-700 group-hover:fill-[#00a31e]"
          />
        </svg>
      </div>

      {/* Contenido Principal */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-8 p-7 sm:p-10 lg:p-12">
        
        {/* Columna Izquierda: Título, Teléfonos Interactivos y Botón Contáctenos */}
        <div className="md:col-span-6 space-y-5">
          <div className="space-y-1.5">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-brand-dark font-display tracking-tight leading-tight">
              Reserva tu cita ahora
            </h3>
            <p className="text-base sm:text-lg text-gray-500 font-medium">
              Tienes alguna inquietud?
            </p>
          </div>

          {/* Números Telefónicos Interactivos */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <a
              href="tel:+573177658608"
              className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#16a34a] hover:text-[#15803d] tracking-tight transition-colors hover:underline"
              title="Llamar al 317 765 8608"
            >
              317 765 8608
            </a>
            <button
              type="button"
              onClick={() => handleCopy('317 765 8608')}
              className="p-1.5 rounded-lg bg-white/80 hover:bg-white text-emerald-600 shadow-sm border border-emerald-200 transition-all hover:scale-110"
              title="Copiar 317 765 8608"
            >
              {copiedPhone === '317 765 8608' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>

            <span className="text-2xl font-bold text-[#16a34a]">–</span>

            <a
              href="tel:+573214879644"
              className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#16a34a] hover:text-[#15803d] tracking-tight transition-colors hover:underline"
              title="Llamar al 3214879644"
            >
              3214879644
            </a>
            <button
              type="button"
              onClick={() => handleCopy('3214879644')}
              className="p-1.5 rounded-lg bg-white/80 hover:bg-white text-emerald-600 shadow-sm border border-emerald-200 transition-all hover:scale-110"
              title="Copiar 3214879644"
            >
              {copiedPhone === '3214879644' ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {copiedPhone && (
            <div className="text-xs font-bold text-emerald-700 bg-emerald-100/90 px-3 py-1 rounded-full inline-flex items-center gap-1.5 animate-in fade-in duration-200">
              <Check className="w-3.5 h-3.5" />
              <span>Número {copiedPhone} copiado al portapapeles</span>
            </div>
          )}

          {/* Fila de Botones Interactivos */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowQuickOptions(!showQuickOptions)}
              className="px-7 py-3.5 rounded-xl bg-[#112416] hover:bg-[#193821] text-white font-bold text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
              <span>Contáctenos</span>
              <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${showQuickOptions ? 'rotate-90' : ''}`} />
            </button>

            <a
              href="https://wa.me/573177658608?text=Hola%2C%20quiero%20reservar%20una%20cita%20de%20consultor%C3%ADa%20en%20Tratamiento%20de%20Aguas"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3.5 rounded-xl bg-white hover:bg-emerald-50 text-emerald-700 font-bold text-sm border border-emerald-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Directo</span>
            </a>
          </div>

          {/* Panel Rápido Desplegable al hacer clic en Contáctenos */}
          {showQuickOptions && (
            <div className="mt-3 p-4 rounded-2xl bg-white/95 backdrop-blur-sm border border-emerald-200 shadow-md space-y-2.5 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="text-xs font-extrabold text-brand-dark uppercase tracking-wider flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                <span>Elige cómo deseas agendar tu diagnóstico:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <a
                  href="#contact"
                  onClick={() => setShowQuickOptions(false)}
                  className="text-xs font-bold px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                >
                  Diligenciar Formulario Web
                </a>
                <a
                  href="https://wa.me/573177658608?text=Hola%2C%20necesito%20agendar%20visita%20t%C3%A9cnica%20para%20Tratamiento%20de%20Aguas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 transition-colors"
                >
                  Agendar por WhatsApp (317 765 8608)
                </a>
                <a
                  href="tel:+573214879644"
                  className="text-xs font-bold px-3.5 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 transition-colors"
                >
                  Llamar al 321 487 9644
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Columna Central: Ícono Circular Punteado Interactivo */}
        <div className="md:col-span-2 flex justify-center">
          <a
            href="https://wa.me/573177658608?text=Hola%2C%20tengo%20una%20inquietud%20sobre%20Tratamiento%20de%20Aguas"
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center justify-center group/phone cursor-pointer"
            title="Escríbenos o llámanos ahora"
          >
            <span className="animate-ping absolute inline-flex h-20 w-20 rounded-full bg-emerald-400/40" />
            <div className="relative w-20 h-20 rounded-full border-2 border-dashed border-emerald-500 bg-white shadow-lg flex items-center justify-center group-hover/phone:scale-110 group-hover/phone:border-emerald-600 group-hover/phone:shadow-emerald-500/30 transition-all duration-300">
              <PhoneCall className="w-8 h-8 text-emerald-600 stroke-[2] group-hover/phone:rotate-12 transition-transform duration-300" />
            </div>
          </a>
        </div>

        {/* Columna Derecha: Fotografía de Especialista en Laboratorio Nítida */}
        <div className="md:col-span-4 flex justify-end">
          <div
            onClick={() => setIsLightboxOpen(true)}
            className="relative w-full max-w-[300px] aspect-[800/716] rounded-bl-[28px] rounded-tr-[28px] rounded-tl-xl rounded-br-xl overflow-hidden shadow-2xl border-4 border-white group/photo cursor-pointer bg-white hover:-translate-y-1 transition-all duration-300"
            title="Haz clic para ampliar imagen"
          >
            <Image
              src="/images/tratamiento-aguas-cita-hd.png"
              alt="Especialista SOGA analizando muestra de agua tratada"
              fill
              priority
              quality={100}
              sizes="(max-width: 768px) 100vw, 320px"
              className="object-cover object-center group-hover/photo:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/50 hover:bg-emerald-600 text-white flex items-center justify-center backdrop-blur-sm opacity-0 group-hover/photo:opacity-100 transition-opacity duration-300">
              <Maximize2 className="w-3.5 h-3.5" />
            </div>
            <div className="absolute bottom-2.5 left-2.5 right-2.5 pointer-events-none">
              <div className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold py-1 px-2.5 rounded-lg border border-white/20 text-center flex items-center justify-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-400" />
                <span>Análisis de Calidad Hídrica</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Modal Lightbox de Pantalla Completa para la foto */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-6 right-6 text-white hover:text-emerald-400 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            className="relative max-w-2xl w-full aspect-[800/716] rounded-3xl overflow-hidden shadow-2xl border-2 border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src="/images/tratamiento-aguas-cita-hd.png"
              alt="Especialista SOGA analizando muestra de agua tratada Ampliada"
              fill
              quality={100}
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
