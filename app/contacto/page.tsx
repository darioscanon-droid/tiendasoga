import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ContactSection } from '@/components/sections/contact-section';

export const metadata: Metadata = {
  title: 'Contáctenos | TIENDA SOGA - Asesoría Especializada',
  description:
    'Comuníquese con nuestros profesionales e ingenieros para asesoría técnica, visitas de inspección y cotizaciones de proyectos ambientales e industriales.',
};

export default function ContactoPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Banner Principal */}
      <section className="relative w-full h-[440px] sm:h-[500px] lg:h-[560px] flex items-end pb-12 sm:pb-16 pt-24 bg-brand-dark text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/banner-contacto-soga.jpg"
            alt="Equipo Técnico y Profesional SOGA"
            fill
            priority
            quality={100}
            className="object-cover object-center opacity-100 contrast-[1.05]"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-white leading-tight drop-shadow-md">
              Asesoría Especializada con Nuestros Profesionales
            </h1>

            <p className="text-base sm:text-lg text-gray-200 leading-relaxed font-normal">
              Diligencie el formulario de atención técnica o comuníquese a nuestras líneas directas en Bogotá para dimensionar su proyecto y coordinar visitas técnicas.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <a href="#contact">
                <Button variant="gold" size="lg" className="font-bold shadow-xl gap-2">
                  <span>Solicitar Asesoría y Cotización</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Sección Única de Formulario y Oficina Principal */}
      <ContactSection />
    </main>
  );
}
