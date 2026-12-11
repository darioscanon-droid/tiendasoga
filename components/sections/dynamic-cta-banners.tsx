'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';

export interface DynamicCtaBannerItem {
  eyebrow?: string;
  quote: string;
  buttonText?: string;
  buttonHref?: string;
  image: string;
}

export function DynamicCtaBanners() {
  const pathname = usePathname();
  const [banners, setBanners] = useState<DynamicCtaBannerItem[]>([]);

  useEffect(() => {
    if (!pathname) return;
    let active = true;
    fetch('/api/settings')
      .then((r) => r.json())
      .then((json) => {
        if (!active || !json?.success || !Array.isArray(json.data)) return;
        const entry = json.data.find((s: { key?: string }) => s.key === 'service_cta_banners');
        const map = (entry?.value || {}) as Record<string, DynamicCtaBannerItem[]>;
        const slug = pathname.split('/').filter(Boolean).pop() || '';
        const found = map[pathname] || map[slug];
        if (Array.isArray(found)) {
          setBanners(found.filter((b) => b && b.quote));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  if (!banners.length) return null;

  return (
    <>
      {banners.map((banner, idx) => (
        <section
          key={`${banner.quote}-${idx}`}
          className="py-10 sm:py-12 bg-white relative overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-900/20 group bg-slate-950">
              <Image
                src={banner.image || '/images/gabinetes-presentation-hd.png'}
                alt={banner.quote}
                fill
                unoptimized
                quality={100}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-center scale-105 group-hover:scale-110 transition-transform duration-700 ease-out opacity-55"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/75 to-slate-950/85 pointer-events-none" />
              <div className="absolute top-0 right-0 w-24 h-24 sm:w-28 sm:h-28 bg-[#1fb844] rounded-bl-full translate-x-8 -translate-y-8 pointer-events-none shadow-lg transition-transform duration-500 group-hover:scale-110" />

              <div className="relative z-10 px-6 py-8 sm:px-10 sm:py-10 lg:px-14 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-8">
                <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-5 sm:gap-6 flex-1">
                  <div className="relative shrink-0">
                    <span className="animate-ping absolute inset-0 rounded-full bg-emerald-400/40" />
                    <div className="relative w-16 h-16 rounded-full bg-white shadow-xl border-2 border-emerald-400/50 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <ShieldCheck className="w-8 h-8 text-[#1fa33f] stroke-[2.2]" />
                    </div>
                  </div>

                  <div className="space-y-1.5 max-w-2xl">
                    {banner.eyebrow && (
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-emerald-400">
                        <span>{banner.eyebrow}</span>
                      </div>
                    )}
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-white font-display tracking-tight leading-snug drop-shadow">
                      &ldquo;{banner.quote}&rdquo;
                    </h3>
                  </div>
                </div>

                <div className="relative shrink-0">
                  <Link
                    href={banner.buttonHref || '/contacto'}
                    className="px-8 py-4 rounded-2xl bg-[#112416] hover:bg-[#1fa33f] text-white font-bold text-sm sm:text-base border border-emerald-500/50 hover:border-emerald-300 shadow-xl shadow-black/40 hover:shadow-emerald-500/30 hover:-translate-y-0.5 transition-all duration-300 inline-flex items-center gap-2.5"
                  >
                    <span>{banner.buttonText || 'Contáctenos'}</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
