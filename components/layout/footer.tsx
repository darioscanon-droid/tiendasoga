'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';

interface FooterLink {
  label: string;
  href: string;
  visible?: boolean;
}

interface FooterConfig {
  logoUrl?: string;
  brandText?: string;
  description?: string;
  certificationText?: string;
  servicesTitle?: string;
  serviceLinks?: FooterLink[];
  contactTitle?: string;
  quickLinks?: FooterLink[];
  phone?: string;
  email?: string;
  address?: string;
}

const DEFAULT_SERVICE_LINKS: FooterLink[] = [
  { label: 'SG-SST - Seguridad y Salud Laboral', href: '/servicios/sg-sst-seguridad-salud-laboral', visible: true },
  { label: 'Limpieza Verde', href: '/servicios/limpieza-verde', visible: true },
  { label: 'Tratamiento de Aguas', href: '/servicios/tratamiento-de-aguas', visible: true },
  { label: 'Energía Solar (Paneles & Kits)', href: '/servicios/energia-solar-paneles-kits', visible: true },
  { label: 'Reciclaje & Bioingeniería', href: '/servicios/reciclaje-bioingenieria', visible: true },
  { label: 'Canecas Inoxidables', href: '/servicios/canecas-inoxidables', visible: true },
  { label: 'Contención & Montajes', href: '/servicios/contencion', visible: true },
  { label: 'Gabinetes de Seguridad', href: '/servicios/gabinetes-seguridad', visible: true },
  { label: 'Linternas Antiexplosión Fulton', href: '/servicios/linternas-antiexplosion-fulton', visible: true },
  { label: 'Absorbentes para Derrames', href: '/servicios/absorbentes-para-derrames', visible: true },
];

const DEFAULT_QUICK_LINKS: FooterLink[] = [
  { label: 'Nosotros', href: '/#nosotros', visible: true },
  { label: 'Tienda de Productos & Soluciones', href: '/#process', visible: true },
  { label: 'Contáctenos & Cotización', href: '/contacto', visible: true },
  { label: 'Portal de Gestión Interna (Admin)', href: '/admin', visible: true },
];

export function Footer() {
  const [cfg, setCfg] = useState<FooterConfig>({});

  useEffect(() => {
    let active = true;
    fetch('/api/settings')
      .then((r) => r.json())
      .then((json) => {
        if (!active || !json?.success || !Array.isArray(json.data)) return;
        const entry = json.data.find((s: { key?: string }) => s.key === 'footer_config');
        if (entry?.value && typeof entry.value === 'object') {
          setCfg(entry.value as FooterConfig);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const serviceLinks = (cfg.serviceLinks && cfg.serviceLinks.length > 0 ? cfg.serviceLinks : DEFAULT_SERVICE_LINKS).filter(
    (l) => l.visible !== false && l.label && l.href
  );
  const quickLinks = (cfg.quickLinks && cfg.quickLinks.length > 0 ? cfg.quickLinks : DEFAULT_QUICK_LINKS).filter(
    (l) => l.visible !== false && l.label && l.href
  );

  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8 border-t border-brand-forest/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 pb-12 border-b border-brand-forest/40">
          {/* Col 1: Brand & Mission */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-14 rounded-2xl overflow-hidden bg-white p-1 border border-white/20 shadow-md flex items-center justify-center">
                <Image
                  src={cfg.logoUrl || '/images/logo.jpg'}
                  alt="Mascota Oficial Tienda Soga"
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>
              <span className="text-2xl font-black tracking-tight font-display text-white">
                {cfg.brandText || 'TIENDA SOGA'}
                <span className="text-brand-gold">.</span>
              </span>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              {cfg.description ||
                'Líderes en soluciones ambientales, biofilia arquitectónica, energía solar, tratamiento de aguas y seguridad laboral en Colombia.'}
            </p>
            {(cfg.certificationText ?? '✦ Empresa Certificada ISO 14001 Medio Ambiente') && (
              <div className="pt-2 text-xs text-brand-emerald font-semibold uppercase tracking-wider">
                {cfg.certificationText || '✦ Empresa Certificada ISO 14001 Medio Ambiente'}
              </div>
            )}
          </div>

          {/* Col 2: Línea de Servicios SOGA */}
          <div>
            {(cfg.servicesTitle !== undefined ? cfg.servicesTitle : 'Línea de Servicios SOGA') && (
              <h4 className="text-base font-bold text-white uppercase tracking-wider mb-4 border-b border-brand-forest/60 pb-2">
                {cfg.servicesTitle !== undefined ? cfg.servicesTitle : 'Línea de Servicios SOGA'}
              </h4>
            )}
            <ul className="space-y-2.5 text-sm text-gray-300">
              {serviceLinks.map((lnk, idx) => (
                <li key={`${lnk.href}-${idx}`}>
                  <Link
                    href={lnk.href}
                    className="hover:text-brand-emerald transition-colors flex items-center gap-1.5"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-brand-gold" />
                    {lnk.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Enlaces Rápidos & Contacto Directo */}
          <div>
            {(cfg.contactTitle !== undefined ? cfg.contactTitle : 'Contacto & Sede') && (
              <h4 className="text-base font-bold text-white uppercase tracking-wider mb-4 border-b border-brand-forest/60 pb-2">
                {cfg.contactTitle !== undefined ? cfg.contactTitle : 'Contacto & Sede'}
              </h4>
            )}
            <ul className="space-y-2.5 text-sm text-gray-300 mb-5">
              {quickLinks.map((lnk, idx) => (
                <li key={`${lnk.href}-${idx}`}>
                  <Link
                    href={lnk.href}
                    className={
                      lnk.href === '/admin'
                        ? 'text-brand-gold font-medium hover:underline'
                        : 'hover:text-brand-emerald transition-colors'
                    }
                  >
                    {lnk.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="space-y-2 text-xs text-gray-300 pt-2 border-t border-brand-forest/40">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                <span>{cfg.phone || 'PBX: 601 9142100 • Cel: 316 5321122'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                <span>{cfg.email || 'Ventas@electromanfer.com'}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                <span>{cfg.address || 'Calle 2 No. 25A- 55 BOGOTA'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
