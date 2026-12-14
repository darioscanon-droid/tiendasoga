'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  ChevronDown,
  ChevronRight,
  Sun,
  ShieldAlert,
  Sparkles,
  Droplets,
  Recycle,
  Layers,
  Zap,
  Box,
  Lightbulb,
  ShoppingBag,
  Flashlight,
  Package,
  Waves,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ServiceSubCategory {
  title: string;
  href: string;
  icon?: React.ElementType;
}

interface ServiceCategory {
  title: string;
  href: string;
  icon: React.ElementType;
  description?: string;
  highlight?: boolean;
  subcategories?: ServiceSubCategory[];
}

const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    title: 'Consultoría Ambiental',
    href: '/servicios/reciclaje-bioingenieria',
    icon: Recycle,
    description: 'Planes de manejo ambiental, trámites y cumplimiento normativo integral.',
    highlight: true,
    subcategories: [
      {
        title: 'Gestión Integral de Residuos (PGIRS)',
        href: '/servicios/gestion-integral-residuos-pgirs',
        icon: Recycle,
      },
      {
        title: 'Planes de emergencia por derrames de hidrocarburos (PEC)',
        href: '/servicios/planes-emergencia-derrames-hidrocarburos-pec',
        icon: Waves,
      },
      {
        title: 'Sistema de Gestión Ambiental (SGA)',
        href: '/servicios/sistema-gestion-ambiental-sga',
        icon: ShieldCheck,
      },
      {
        title: 'Auditoria Ambiental',
        href: '/servicios/auditoria-ambiental',
        icon: ShieldCheck,
      },
    ],
  },
  {
    title: 'SG-SST - Seguridad y Salud Laboral',
    href: '/servicios/sg-sst-seguridad-salud-laboral',
    icon: ShieldAlert,
    description: 'Sistemas de gestión, normatividad y prevención de riesgos laborales.',
    highlight: true,
    subcategories: [
      {
        title: 'Diseño e Implementación del SG-SST',
        href: '/servicios/diseno-implementacion-sg-sst',
        icon: ShieldCheck,
      },
      {
        title: 'Auditoria de estándares mínimos del SG-SST',
        href: '/servicios/auditoria-estandares-minimos-sg-sst',
        icon: ShieldCheck,
      },
      {
        title: 'Planes Estratégicos de Seguridad Vial (PESV)',
        href: '/servicios/planes-estrategicos-seguridad-vial-pesv',
        icon: ShieldCheck,
      },
      {
        title: 'Planes de Saneamiento Básico Empresarial',
        href: '/servicios/planes-saneamiento-basico-empresarial',
        icon: Sparkles,
      },
    ],
  },
];

const STORE_CATEGORIES: ServiceCategory[] = [
  {
    title: 'Línea Solar',
    href: '/servicios/linea-solar',
    icon: Sun,
    description: 'Generación fotovoltaica y transición energética sostenible.',
    highlight: true,
    subcategories: [
      {
        title: 'Paneles Solares',
        href: '/servicios/energia-solar-paneles-kits',
        icon: Zap,
      },
      {
        title: 'Kit Solar',
        href: '/productos/kits-solares-autonomos-hibridos',
        icon: Box,
      },
      {
        title: 'Lámparas Solares',
        href: '/productos/lamparas-solares-alumbrado-publico',
        icon: Lightbulb,
      },
    ],
  },
  {
    title: 'Línea Ecológica',
    href: '/productos/linea-ecologica-insumos-biodegradables',
    icon: Sparkles,
    description: 'Insumos y productos biológicos biodegradables amigables con el medio ambiente.',
  },
  {
    title: 'Línea Contención Ambiental',
    href: '/servicios/contencion',
    icon: Layers,
    description: 'Bioingeniería de taludes, geomallas y control de erosión.',
    highlight: true,
    subcategories: [
      {
        title: 'Estibas Antiderrame',
        href: '/servicios/estibas-antiderrame',
        icon: Package,
      },
      {
        title: 'Barreras de Contención',
        href: '/servicios/barreras-de-contencion',
        icon: Waves,
      },
      {
        title: 'Geomembranas',
        href: '/servicios/geomembranas',
        icon: Layers,
      },
    ],
  },
  {
    title: 'Linternas antiexplosión fullton',
    href: '/servicios/linternas-antiexplosion-fulton',
    icon: Flashlight,
    description: 'Linternas industriales Fulton intrínsecamente seguras con certificación HazLoc.',
  },
  {
    title: 'Limpieza Verde',
    href: '/servicios/limpieza-verde',
    icon: Sparkles,
    description: 'Protocolos ecológicos con insumos biodegradables libres de químicos.',
  },
  {
    title: 'Tratamiento de Aguas',
    href: '/servicios/tratamiento-de-aguas',
    icon: Droplets,
    description: 'Purificación, biofiltración, captación de aguas lluvias y reuso.',
  },
  {
    title: 'Gabinetes De Seguridad',
    href: '/servicios/gabinetes-seguridad',
    icon: Package,
    description: 'Gabinetes certificados para almacenamiento seguro de químicos y sustancias inflamables.',
  },
  {
    title: 'Absorbente Para Derrames',
    href: '/servicios/absorbentes-para-derrames',
    icon: Waves,
    description: 'Kits y materiales absorbentes para control de hidrocarburos.',
  },
  {
    title: 'Reciclaje',
    href: '/servicios/reciclaje-bioingenieria',
    icon: Recycle,
    description: 'Economía circular, canecas inoxidables y biocompostaje.',
  },
  {
    title: 'Puntos Ecologicos',
    href: '/servicios/canecas-inoxidables',
    icon: Trash2,
    description: 'Puntos ecológicos y canecas en acero inoxidable para separación de residuos.',
  },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);
  const [activeServicesSubmenu, setActiveServicesSubmenu] = useState<string | null>(null);
  const [isStoreDropdownOpen, setIsStoreDropdownOpen] = useState(false);
  const [activeStoreSubmenu, setActiveStoreSubmenu] = useState<string | null>(null);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const [mobileExpandedSubmenu, setMobileExpandedSubmenu] = useState<string | null>(null);
  const [mobileStoreExpanded, setMobileStoreExpanded] = useState(false);
  const [mobileStoreSolarExpanded, setMobileStoreSolarExpanded] = useState(false);
  const [headerLogoUrl, setHeaderLogoUrl] = useState('/images/logo.jpg');
  const [headerBrandText, setHeaderBrandText] = useState('TIENDA SOGA');
  const [customNavLinks, setCustomNavLinks] = useState<typeof navLinks | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/settings')
      .then((r) => r.json())
      .then((json) => {
        if (!active || !json?.success || !Array.isArray(json.data)) return;
        const entry = json.data.find((s: { key?: string }) => s.key === 'header_config');
        const cfg = entry?.value as
          | {
              logoUrl?: string;
              brandText?: string;
              navItems?: { label: string; href: string; dropdownType?: 'services' | 'store'; visible?: boolean }[];
            }
          | undefined;
        if (!cfg) return;
        if (cfg.logoUrl) setHeaderLogoUrl(cfg.logoUrl);
        if (cfg.brandText) setHeaderBrandText(cfg.brandText);
        if (Array.isArray(cfg.navItems) && cfg.navItems.length > 0) {
          setCustomNavLinks(
            cfg.navItems
              .filter((it) => it.visible !== false && it.label && it.href)
              .map((it) =>
                it.dropdownType
                  ? { label: it.label, href: it.href, isDropdown: true, dropdownType: it.dropdownType }
                  : { label: it.label, href: it.href }
              )
          );
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const storeDropdownRef = useRef<HTMLDivElement>(null);
  const servicesCloseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const storeCloseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openServicesDropdown = () => {
    if (servicesCloseTimeoutRef.current) {
      clearTimeout(servicesCloseTimeoutRef.current);
      servicesCloseTimeoutRef.current = null;
    }
    setIsServicesDropdownOpen(true);
  };

  const scheduleCloseServicesDropdown = () => {
    if (servicesCloseTimeoutRef.current) clearTimeout(servicesCloseTimeoutRef.current);
    servicesCloseTimeoutRef.current = setTimeout(() => {
      setIsServicesDropdownOpen(false);
      setActiveServicesSubmenu(null);
    }, 120);
  };

  const openStoreDropdown = () => {
    if (storeCloseTimeoutRef.current) {
      clearTimeout(storeCloseTimeoutRef.current);
      storeCloseTimeoutRef.current = null;
    }
    setIsStoreDropdownOpen(true);
  };

  const scheduleCloseStoreDropdown = () => {
    if (storeCloseTimeoutRef.current) clearTimeout(storeCloseTimeoutRef.current);
    storeCloseTimeoutRef.current = setTimeout(() => {
      setIsStoreDropdownOpen(false);
      setActiveStoreSubmenu(null);
    }, 120);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (servicesDropdownRef.current && !servicesDropdownRef.current.contains(target)) {
        setIsServicesDropdownOpen(false);
        setActiveServicesSubmenu(null);
      }
      if (storeDropdownRef.current && !storeDropdownRef.current.contains(target)) {
        setIsStoreDropdownOpen(false);
        setActiveStoreSubmenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { label: 'Nosotros', href: '/#nosotros' },
    { label: 'Línea de Servicios SOGA', href: '/#services', isDropdown: true, dropdownType: 'services' },
    { label: 'Productos', href: '/#process', isDropdown: true, dropdownType: 'store' },
    { label: 'Contáctenos', href: '/contacto' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5 text-brand-dark'
          : 'bg-white py-3 shadow-sm text-brand-dark'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="relative w-11 h-12 rounded-xl overflow-hidden border border-gray-100 shadow-sm flex items-center justify-center bg-white group-hover:scale-105 transition-transform p-1">
            <Image
              src={headerLogoUrl}
              alt="Mascota Oficial Tienda Soga"
              fill
              unoptimized
              className="object-contain"
              priority
            />
          </div>
          <div>
            <span className="text-xl sm:text-2xl font-black tracking-tight text-brand-forest block leading-none font-display">
              {headerBrandText}<span className="text-brand-emerald">.</span>
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links (Visible from md / 768px onwards) */}
        <nav className="hidden md:flex items-center space-x-3 lg:space-x-6 xl:space-x-7 text-xs lg:text-sm font-medium">
          {(customNavLinks || navLinks).map((link) => {
            if (link.dropdownType === 'services') {
              return (
                <div
                  key={link.label}
                  ref={servicesDropdownRef}
                  className="relative group"
                  onMouseEnter={openServicesDropdown}
                  onMouseLeave={scheduleCloseServicesDropdown}
                >
                  {/* Services trigger button */}
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-gray-700 hover:text-brand-emerald transition-colors py-1"
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isServicesDropdownOpen ? 'rotate-180 text-brand-forest' : 'text-gray-400'
                      }`}
                    />
                  </Link>

                  {/* Level 1 Dropdown Menu */}
                  {isServicesDropdownOpen && (
                    <div className="absolute top-full left-0 pt-1.5 z-50">
                      <div className="w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 py-3">
                        <div className="px-4 py-2 border-b border-gray-100">
                          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                            Categorías de Servicios
                          </span>
                        </div>

                        <div className="py-1">
                          {SERVICE_CATEGORIES.map((cat) => {
                            const Icon = cat.icon;
                            const hasSub = !!cat.subcategories && cat.subcategories.length > 0;

                            return (
                              <div
                                key={cat.title}
                                className="relative"
                                onMouseEnter={() => {
                                  if (hasSub) setActiveServicesSubmenu(cat.title);
                                  else setActiveServicesSubmenu(null);
                                }}
                              >
                                <a
                                  href={cat.href}
                                  onClick={() => setIsServicesDropdownOpen(false)}
                                  className={`flex items-center justify-between px-4 py-2.5 text-xs font-semibold transition-colors group/item ${
                                    cat.highlight
                                      ? 'bg-amber-50/70 text-amber-900 font-bold hover:bg-amber-100/80 border-y border-amber-200/50'
                                      : 'text-gray-700 hover:bg-brand-50 hover:text-brand-forest'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5">
                                    <div
                                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                        cat.highlight
                                          ? 'bg-amber-400 text-brand-dark'
                                          : 'bg-gray-100 text-brand-leaf group-hover/item:bg-brand-forest group-hover/item:text-brand-gold'
                                      } transition-colors`}
                                    >
                                      <Icon className="w-4 h-4" />
                                    </div>
                                    <div>
                                      <span className="block leading-tight">{cat.title}</span>
                                      {cat.highlight && (
                                        <span className="text-[10px] text-amber-700 font-normal">
                                          Submenú disponible
                                        </span>
                                      )}
                                    </div>
                                  </div>

                                  {hasSub && (
                                    <div className="flex items-center text-amber-700 font-black text-sm pl-2">
                                      <ChevronRight className="w-4 h-4 text-amber-600" />
                                    </div>
                                  )}
                                </a>

                                {/* Level 2 Submenu */}
                                {hasSub && activeServicesSubmenu === cat.title && (
                                  <div className="absolute left-full top-0 pl-1.5 z-50">
                                    <div
                                      className="w-64 bg-white rounded-2xl shadow-2xl border border-amber-200 py-2.5"
                                      onMouseEnter={() => setActiveServicesSubmenu(cat.title)}
                                    >
                                      <div className="px-4 py-1.5 border-b border-amber-100 mb-1">
                                        <span className="text-[10px] font-extrabold uppercase text-amber-800 tracking-wider">
                                          Submenú {cat.title}
                                        </span>
                                      </div>

                                      {cat.subcategories!.map((sub) => {
                                        const SubIcon = sub.icon || Zap;
                                        return (
                                          <a
                                            key={sub.title}
                                            href={sub.href}
                                            onClick={() => {
                                              setIsServicesDropdownOpen(false);
                                              setActiveServicesSubmenu(null);
                                            }}
                                            className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-amber-50 hover:text-amber-900 transition-colors"
                                          >
                                            <div className="w-6 h-6 rounded-md bg-amber-100 text-amber-800 flex items-center justify-center">
                                              <SubIcon className="w-3.5 h-3.5" />
                                            </div>
                                            <span>{sub.title}</span>
                                          </a>
                                        );
                                      })}
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            if (link.dropdownType === 'store') {
              return (
                <div
                  key={link.label}
                  ref={storeDropdownRef}
                  className="relative group"
                  onMouseEnter={openStoreDropdown}
                  onMouseLeave={scheduleCloseStoreDropdown}
                >
                  {/* Store trigger button */}
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 text-gray-700 hover:text-brand-emerald transition-colors py-1"
                  >
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isStoreDropdownOpen ? 'rotate-180 text-brand-forest' : 'text-gray-400'
                      }`}
                    />
                  </Link>

                  {/* Level 1 Dropdown Menu for Productos */}
                  {isStoreDropdownOpen && (
                    <div className="absolute top-full left-0 pt-1.5 z-50">
                      <div className="w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 py-3">
                        <div className="px-4 py-2 border-b border-gray-100">
                          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                            Categorías de Productos
                          </span>
                        </div>

                        <div className="py-1">
                          {STORE_CATEGORIES.map((cat) => {
                            const Icon = cat.icon;
                            const hasSub = !!cat.subcategories && cat.subcategories.length > 0;

                            return (
                              <div
                                key={cat.title}
                                className="relative"
                                onMouseEnter={() => {
                                  if (hasSub) setActiveStoreSubmenu(cat.title);
                                  else setActiveStoreSubmenu(null);
                                }}
                              >
                                <Link
                                  href={cat.href}
                                  onClick={() => setIsStoreDropdownOpen(false)}
                                  className={`flex items-center justify-between px-4 py-2.5 text-xs font-semibold transition-colors group/item ${
                                    cat.highlight
                                      ? 'bg-amber-50/70 text-amber-900 font-bold hover:bg-amber-100/80 border-y border-amber-200/50'
                                      : 'text-gray-700 hover:bg-brand-50 hover:text-brand-forest'
                                  }`}
                                >
                                  <div className="flex items-center gap-2.5">
                                    <div
                                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                        cat.highlight
                                          ? 'bg-amber-400 text-brand-dark'
                                          : 'bg-gray-100 text-brand-leaf group-hover/item:bg-brand-forest group-hover/item:text-brand-gold'
                                      } transition-colors`}
                                    >
                                      <Icon className="w-4 h-4" />
                                    </div>
                                    <div>
                                      <span className="block leading-tight">{cat.title}</span>
                                      {cat.highlight && (
                                        <span className="text-[10px] text-amber-700 font-normal">
                                          Submenú disponible
                                        </span>
                                      )}
                                    </div>
                                  </div>

                                  {hasSub && (
                                    <div className="flex items-center text-amber-700 font-black text-sm pl-2">
                                      <ChevronRight className="w-4 h-4 text-amber-600" />
                                    </div>
                                  )}
                                </Link>

                                {/* Level 2 Submenu for Productos (Energía Solar, Reciclaje, etc.) */}
                                {hasSub && activeStoreSubmenu === cat.title && (
                                  <div className="absolute left-full top-0 pl-1.5 z-50">
                                    <div
                                      className="w-64 bg-white rounded-2xl shadow-2xl border border-amber-200 py-2.5"
                                      onMouseEnter={() => setActiveStoreSubmenu(cat.title)}
                                    >
                                      <div className="px-4 py-1.5 border-b border-amber-100 mb-1">
                                        <span className="text-[10px] font-extrabold uppercase text-amber-800 tracking-wider">
                                          Submenú {cat.title}
                                        </span>
                                      </div>

                                      {cat.subcategories!.map((sub) => {
                                        const SubIcon = sub.icon || Zap;
                                        return (
                                          <Link
                                            key={sub.title}
                                            href={sub.href}
                                            onClick={() => {
                                              setIsStoreDropdownOpen(false);
                                              setActiveStoreSubmenu(null);
                                            }}
                                            className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-amber-50 hover:text-amber-900 transition-colors"
                                          >
                                            <div className="w-6 h-6 rounded-md bg-amber-100 text-amber-800 flex items-center justify-center">
                                              <SubIcon className="w-3.5 h-3.5" />
                                            </div>
                                            <span>{sub.title}</span>
                                          </Link>
                                        );
                                      })}
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-brand-emerald transition-colors relative py-1 hover:font-semibold"
              >
                {link.label}
              </Link>
            );
          })}

          <Link
            href="/admin"
            className="text-xs font-semibold text-gray-500 hover:text-brand-forest px-2.5 py-1 rounded-md border border-gray-200 hover:border-brand-emerald transition-colors"
          >
            Panel Admin
          </Link>
        </nav>

        {/* Action Button & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link href="/contacto" className="hidden sm:inline-flex">
            <Button variant="gold" size="md" className="gap-2 font-bold shadow-md">
              <span>Cotizar Proyecto</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Abrir menú de navegación"
            className="md:hidden p-2 rounded-xl text-brand-forest hover:bg-gray-100 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 shadow-xl px-6 py-6 animate-in slide-in-from-top-3 duration-200 max-h-[85vh] overflow-y-auto">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => {
              if (link.dropdownType === 'services') {
                return (
                  <div key={link.label} className="border-b border-gray-100 pb-2">
                    <button
                      onClick={() => setMobileServicesExpanded(!mobileServicesExpanded)}
                      className="w-full flex items-center justify-between py-2 text-base font-bold text-gray-900"
                    >
                      <span className="flex items-center gap-2">
                        <span>{link.label}</span>
                        <span className="text-[10px] bg-brand-50 text-brand-forest px-2 py-0.5 rounded-full font-semibold">
                          9 Categorías
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-gray-500 transition-transform ${
                          mobileServicesExpanded ? 'rotate-180 text-brand-forest' : ''
                        }`}
                      />
                    </button>

                    {mobileServicesExpanded && (
                      <div className="pl-3 pr-1 py-2 space-y-2 bg-gray-50/70 rounded-2xl border border-gray-100 mt-1">
                        {SERVICE_CATEGORIES.map((cat) => {
                          const Icon = cat.icon;
                          const hasSub = !!cat.subcategories && cat.subcategories.length > 0;

                          return (
                            <div key={cat.title} className="space-y-1">
                              <div
                                className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold ${
                                  cat.highlight
                                    ? 'bg-amber-100 text-amber-950 font-bold border border-amber-300'
                                    : 'text-gray-700 hover:bg-white'
                                }`}
                              >
                                <Link
                                  href={cat.href}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className="flex items-center gap-2 flex-1"
                                >
                                  <Icon className="w-4 h-4 shrink-0 text-brand-leaf" />
                                  <span>{cat.title}</span>
                                </Link>

                                {hasSub && (
                                  <button
                                    onClick={() =>
                                      setMobileExpandedSubmenu(
                                        mobileExpandedSubmenu === cat.title ? null : cat.title
                                      )
                                    }
                                    className="p-1 text-amber-800"
                                    aria-label={`Ver submenú de ${cat.title}`}
                                  >
                                    <ChevronDown
                                      className={`w-4 h-4 transition-transform ${
                                        mobileExpandedSubmenu === cat.title ? 'rotate-180' : ''
                                      }`}
                                    />
                                  </button>
                                )}
                              </div>

                              {/* Mobile Submenu for Services */}
                              {hasSub && mobileExpandedSubmenu === cat.title && (
                                <div className="pl-6 py-1 space-y-1 border-l-2 border-amber-400 ml-3">
                                  {cat.subcategories!.map((sub) => {
                                    const SubIcon = sub.icon || Zap;
                                    return (
                                      <Link
                                        key={sub.title}
                                        href={sub.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex items-center gap-2 py-1.5 px-2 text-xs font-semibold text-amber-900 bg-amber-50/60 rounded-lg"
                                      >
                                        <SubIcon className="w-3.5 h-3.5 text-amber-700" />
                                        <span>{sub.title}</span>
                                      </Link>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              if (link.dropdownType === 'store') {
                return (
                  <div key={link.label} className="border-b border-gray-100 pb-2">
                    <button
                      onClick={() => setMobileStoreExpanded(!mobileStoreExpanded)}
                      className="w-full flex items-center justify-between py-2 text-base font-bold text-gray-900"
                    >
                      <span className="flex items-center gap-2">
                        <span>{link.label}</span>
                        <span className="text-[10px] bg-amber-50 text-amber-800 px-2 py-0.5 rounded-full font-semibold">
                          3 Líneas
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-gray-500 transition-transform ${
                          mobileStoreExpanded ? 'rotate-180 text-brand-forest' : ''
                        }`}
                      />
                    </button>

                    {mobileStoreExpanded && (
                      <div className="pl-3 pr-1 py-2 space-y-2 bg-gray-50/70 rounded-2xl border border-gray-100 mt-1">
                        {STORE_CATEGORIES.map((cat) => {
                          const Icon = cat.icon;
                          const hasSub = !!cat.subcategories && cat.subcategories.length > 0;

                          return (
                            <div key={cat.title} className="space-y-1">
                              <div
                                className={`flex items-center justify-between p-2 rounded-xl text-xs font-semibold ${
                                  cat.highlight
                                    ? 'bg-amber-100 text-amber-950 font-bold border border-amber-300'
                                    : 'text-gray-700 hover:bg-white'
                                }`}
                              >
                                <Link
                                  href={cat.href}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  className="flex items-center gap-2 flex-1"
                                >
                                  <Icon className="w-4 h-4 shrink-0 text-brand-leaf" />
                                  <span>{cat.title}</span>
                                </Link>

                                {hasSub && (
                                  <button
                                    onClick={() => setMobileStoreSolarExpanded(!mobileStoreSolarExpanded)}
                                    className="p-1 text-amber-800"
                                    aria-label="Ver submenú de línea solar"
                                  >
                                    <ChevronDown
                                      className={`w-4 h-4 transition-transform ${
                                        mobileStoreSolarExpanded ? 'rotate-180' : ''
                                      }`}
                                    />
                                  </button>
                                )}
                              </div>

                              {/* Mobile Submenu for Tienda -> Línea Solar */}
                              {hasSub && mobileStoreSolarExpanded && (
                                <div className="pl-6 py-1 space-y-1 border-l-2 border-amber-400 ml-3">
                                  {cat.subcategories!.map((sub) => {
                                    const SubIcon = sub.icon || Zap;
                                    return (
                                      <Link
                                        key={sub.title}
                                        href={sub.href}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="flex items-center gap-2 py-1.5 px-2 text-xs font-semibold text-amber-900 bg-amber-50/60 rounded-lg"
                                      >
                                        <SubIcon className="w-3.5 h-3.5 text-amber-700" />
                                        <span>{sub.title}</span>
                                      </Link>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-base font-medium text-gray-800 hover:text-brand-emerald py-1 border-b border-gray-50"
                >
                  {link.label}
                </Link>
              );
            })}

            <Link
              href="/admin"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-sm font-semibold text-brand-forest py-2 flex items-center justify-between"
            >
              <span>Acceso a Panel Administrativo</span>
              <ShieldCheck className="w-4 h-4 text-brand-emerald" />
            </Link>

            <div className="pt-2">
              <Link href="/contacto" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="gold" size="md" className="w-full justify-center">
                  Solicitar Cotización Inmediata
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
