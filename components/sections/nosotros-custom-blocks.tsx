'use client';

import React, { useEffect, useState } from 'react';

interface NosotrosConfig {
  banner_url?: string;
  banners?: string[];
  blocks?: { title: string; desc: string; image: string }[];
  asesoria_blocks?: {
    eyebrow: string;
    title: string;
    description: string;
    image: string;
    bulletsText: string;
  }[];
  nuestros_subheading?: string;
  nuestros_cards?: { icon: string; title: string; description: string; image: string }[];
}

export function NosotrosCustomBlocks() {
  const [cfg, setCfg] = useState<NosotrosConfig | null>(null);

  useEffect(() => {
    fetch('/api/settings')
      .then((r) => (r.ok ? r.json() : []))
      .then((rows) => {
        if (!Array.isArray(rows)) return;
        const entry = rows.find((s: { key?: string }) => s.key === 'nosotros_config');
        if (entry?.value) setCfg(entry.value as NosotrosConfig);
      })
      .catch(() => {});
  }, []);

  if (!cfg) return null;

  const banners = (cfg.banners && cfg.banners.length > 0 ? cfg.banners : cfg.banner_url ? [cfg.banner_url] : []).filter(Boolean);
  const hasBlocks = (cfg.blocks?.length || 0) > 0;
  const hasAsesoria = (cfg.asesoria_blocks?.length || 0) > 0;
  const hasCards = (cfg.nuestros_cards?.length || 0) > 0;

  if (banners.length === 0 && !hasBlocks && !hasAsesoria && !hasCards) return null;

  return (
    <div className="space-y-12 mb-16">
      {banners.length > 0 && (
        <div className="space-y-4">
          {banners.map((url, idx) => (
            <div key={idx} className="relative w-full h-[260px] md:h-[360px] rounded-3xl overflow-hidden shadow-xl">
              <img src={url} alt={`Nosotros banner ${idx + 1}`} className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      )}

      {hasBlocks && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cfg.blocks!.map((b, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 space-y-3">
              {b.image && (
                <img src={b.image} alt={b.title} className="w-full h-44 object-cover rounded-xl" />
              )}
              {b.title && <h3 className="text-lg font-bold text-brand-green">{b.title}</h3>}
              {b.desc && <p className="text-sm text-gray-600 leading-relaxed">{b.desc}</p>}
            </div>
          ))}
        </div>
      )}

      {hasAsesoria && (
        <div className="space-y-8">
          {cfg.asesoria_blocks!.map((ab, idx) => (
            <div key={idx} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-white rounded-3xl p-6 md:p-8 shadow-md border border-gray-100">
              {ab.image && (
                <img src={ab.image} alt={ab.title} className="w-full h-64 object-cover rounded-2xl" />
              )}
              <div className="space-y-3">
                {ab.eyebrow && (
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-emerald">
                    {ab.eyebrow}
                  </span>
                )}
                {ab.title && <h3 className="text-2xl font-serif font-bold text-brand-green">{ab.title}</h3>}
                {ab.description && <p className="text-sm text-gray-600 leading-relaxed">{ab.description}</p>}
                {ab.bulletsText && (
                  <ul className="space-y-1.5 pt-2">
                    {ab.bulletsText.split('|').map((item, i) => (
                      <li key={i} className="text-sm text-gray-700 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-emerald" />
                        {item.trim()}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {hasCards && (
        <div className="space-y-6">
          {cfg.nuestros_subheading && (
            <h3 className="text-2xl font-serif font-bold text-brand-green text-center">
              {cfg.nuestros_subheading}
            </h3>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cfg.nuestros_cards!.map((c, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 space-y-3">
                {c.image && (
                  <img src={c.image} alt={c.title} className="w-full h-40 object-cover rounded-xl" />
                )}
                {c.title && <h4 className="text-base font-bold text-brand-green">{c.title}</h4>}
                {c.description && <p className="text-sm text-gray-600">{c.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
