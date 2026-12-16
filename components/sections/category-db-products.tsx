'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, FileText } from 'lucide-react';

interface DbProduct {
  id: string;
  title: string;
  slug: string;
  category?: string;
  category_id?: string | null;
  short_desc?: string;
  full_desc?: string;
  image_url?: string;
  base_price?: number;
  metadata?: {
    highlights?: string[];
    specs?: string[];
    components?: string[];
    warranty?: string;
    datasheet_url?: string;
  };
}

export function CategoryDbProducts({
  categoryName,
  categorySlug,
}: {
  categoryName: string;
  categorySlug: string;
}) {
  const [products, setProducts] = useState<DbProduct[]>([]);

  useEffect(() => {
    fetch('/api/products?limit=200')
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        const rows: DbProduct[] = Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : [];
        const norm = (s: string) =>
          s
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();
        const stem = (w: string) => w.replace(/(es|s)$/, '');
        const targetName = norm(categoryName);
        const targetSlug = norm(categorySlug);
        const targetWords = `${targetName} ${targetSlug.replace(/-/g, ' ')}`
          .split(/\s+/)
          .map(stem)
          .filter((w) => w.length > 2);
        const matched = rows.filter((p) => {
          const c = norm(p.category || '');
          if (!c) return false;
          if (c === targetName || c === targetSlug || targetName.includes(c) || c.includes(targetName)) {
            return true;
          }
          const cWords = c.split(/\s+/).map(stem).filter((w) => w.length > 2);
          return cWords.length > 0 && cWords.every((w) => targetWords.includes(w));
        });
        setProducts(matched);
      })
      .catch(() => {});
  }, [categoryName, categorySlug]);

  if (products.length === 0) return null;

  return (
    <section className="py-12 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center border-b border-gray-200 pb-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 block">
            Catálogo Dinámico SOGA
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-brand-dark font-display">
            Productos en {categoryName}
          </h2>
        </div>

        <div className="space-y-4">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl border border-gray-200 hover:border-emerald-400 shadow-sm hover:shadow-lg transition-all p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex flex-col sm:flex-row gap-5 flex-1">
                {p.image_url && (
                  <div className="relative w-full sm:w-48 h-40 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden shrink-0">
                    <img
                      src={p.image_url}
                      alt={p.title}
                      className="w-full h-full object-contain p-2"
                    />
                  </div>
                )}
                <div className="space-y-2 flex-1">
                  <h3 className="text-lg font-extrabold text-brand-dark font-display">
                    {p.title}
                  </h3>
                  {p.short_desc && (
                    <p className="text-sm text-gray-600">{p.short_desc}</p>
                  )}
                  {p.metadata?.specs && p.metadata.specs.length > 0 && (
                    <ul className="text-xs text-gray-500 space-y-0.5 list-disc list-inside">
                      {p.metadata.specs.slice(0, 3).map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  )}
                  {p.metadata?.datasheet_url && (
                    <a
                      href={p.metadata.datasheet_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:underline pt-1"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Descargar Ficha Técnica</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
                <span className="text-lg font-black text-emerald-700">
                  {p.base_price && Number(p.base_price) > 0
                    ? `$ ${Number(p.base_price).toLocaleString('es-CO')}`
                    : 'Cotizar'}
                </span>
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-colors"
                >
                  <span>Solicitar Cotización</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
