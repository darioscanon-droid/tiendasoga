'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, FileText } from 'lucide-react';

interface DbProduct {
  id: string;
  title: string;
  slug: string;
  sku?: string | null;
  category?: string;
  category_id?: string | null;
  short_desc?: string;
  full_desc?: string;
  image_url?: string;
  ficha_tecnica_url?: string | null;
  base_price?: number;
  product_images?: { url?: string; sort_order?: number }[];
  metadata?: {
    images?: string[];
    highlights?: string[];
    highlights_rows?: { label?: string; value?: string; isHeader?: boolean }[];
    specs?: string[];
    specs_rows?: { label?: string; value?: string; isHeader?: boolean }[];
    components?: string[];
    warranty?: string;
    datasheet_url?: string;
  };
}

function getImagesFromProduct(p: DbProduct): string[] {
  const rel = Array.isArray(p.product_images)
    ? [...p.product_images]
        .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
        .map((img) => String(img.url || '').trim())
        .filter(Boolean)
    : [];
  const metaImgs = Array.isArray(p.metadata?.images)
    ? p.metadata!.images!.map((u) => String(u || '').trim()).filter(Boolean)
    : [];
  return Array.from(new Set([...metaImgs, ...rel, String(p.image_url || '').trim()].filter(Boolean)));
}

function getHighlightRowsFromProduct(p: DbProduct): { label: string; value: string; isHeader?: boolean }[] {
  if (Array.isArray(p.metadata?.highlights_rows) && p.metadata!.highlights_rows!.length > 0) {
    return p.metadata!.highlights_rows!
      .map((r) => ({
        label: String(r.label || '').trim(),
        value: String(r.value || '').trim(),
        isHeader: Boolean(r.isHeader),
      }))
      .filter((r) => r.label || r.value);
  }
  if (Array.isArray(p.metadata?.highlights) && p.metadata!.highlights!.length > 0) {
    return p.metadata!.highlights!.map((line) => {
      const clean = String(line || '').trim();
      if (clean.startsWith('## ')) {
        return { label: clean.replace(/^##\s+/, '').trim(), value: '', isHeader: true };
      }
      const idx = clean.indexOf(':');
      if (idx > -1) {
        return { label: clean.slice(0, idx).trim(), value: clean.slice(idx + 1).trim() };
      }
      return { label: clean, value: '' };
    });
  }
  return [];
}

function getSpecRowsFromProduct(p: DbProduct): { label: string; value: string; isHeader?: boolean }[] {
  if (Array.isArray(p.metadata?.specs_rows) && p.metadata!.specs_rows!.length > 0) {
    return p.metadata!.specs_rows!.map((r) => ({
      label: String(r.label || '').trim(),
      value: String(r.value || '').trim(),
      isHeader: Boolean(r.isHeader),
    })).filter((r) => r.label || r.value);
  }
  if (Array.isArray(p.metadata?.specs) && p.metadata!.specs!.length > 0) {
    return p.metadata!.specs!.map((line, i) => {
      const clean = String(line || '').trim();
      if (clean.startsWith('## ')) {
        return { label: clean.replace(/^##\s+/, '').trim(), value: '', isHeader: true };
      }
      const idx = clean.indexOf(':');
      if (idx > -1) {
        return { label: clean.slice(0, idx).trim(), value: clean.slice(idx + 1).trim() };
      }
      return { label: `Especificación ${i + 1}`, value: clean };
    });
  }
  return [];
}

export function CategoryDbProducts({
  categoryName,
  categorySlug,
}: {
  categoryName: string;
  categorySlug: string;
}) {
  const [products, setProducts] = useState<DbProduct[]>([]);
  const [selectedImgByProd, setSelectedImgByProd] = useState<Record<string, string>>({});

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
        const genericCatIds = new Set(['cat-solar', 'cat-linea-solar', 'cat-sst', 'cat-ambiental']);
        const matched = rows.filter((p) => {
          if (p.id && p.id.startsWith('prod-')) return false;
          const c = norm(p.category || '');
          const rawCid = String(p.category_id || '').trim().toLowerCase();
          const cid = genericCatIds.has(rawCid)
            ? ''
            : norm(rawCid.replace(/^cat-/, '').replace(/-/g, ' '));
          if (!c && !cid) return false;
          if (
            c === targetName ||
            c === targetSlug.replace(/-/g, ' ') ||
            (cid && (targetSlug === cid.replace(/\s+/g, '-') || targetSlug.startsWith(cid.replace(/\s+/g, '-'))))
          ) {
            return true;
          }
          const cWords = c.split(/\s+/).map(stem).filter((w) => w.length > 2);
          // Require all category words (including distinguishing noun like panel vs lampara vs kit) to match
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

        <div className="space-y-6">
          {products.map((p) => {
            const imgs = getImagesFromProduct(p);
            const activeImg = selectedImgByProd[p.id] || imgs[0];
            const highlightRows = getHighlightRowsFromProduct(p);
            const specRows = getSpecRowsFromProduct(p);
            const datasheet = p.metadata?.datasheet_url || p.ficha_tecnica_url;
            return (
              <div
                key={p.id}
                className="bg-white rounded-2xl border border-gray-200 hover:border-emerald-400 shadow-sm hover:shadow-lg transition-all p-5 sm:p-6 space-y-5"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex flex-col sm:flex-row gap-5 flex-1">
                    {activeImg && (
                      <div className="w-full sm:w-52 shrink-0 space-y-2">
                        <div className="relative w-full h-40 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden">
                          <img
                            src={activeImg}
                            alt={p.title}
                            className="w-full h-full object-contain p-2"
                          />
                          {imgs.length > 1 && (
                            <span className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded bg-black/70 text-white text-[10px] font-bold">
                              {imgs.length} fotos
                            </span>
                          )}
                        </div>
                        {imgs.length > 1 && (
                          <div className="flex gap-1.5 overflow-x-auto pb-1">
                            {imgs.map((url, iIdx) => (
                              <button
                                key={iIdx}
                                type="button"
                                onClick={() =>
                                  setSelectedImgByProd((prev) => ({ ...prev, [p.id]: url }))
                                }
                                className={`w-11 h-11 rounded-lg border overflow-hidden shrink-0 bg-gray-50 ${
                                  activeImg === url
                                    ? 'border-emerald-600 ring-1 ring-emerald-500'
                                    : 'border-gray-200 opacity-75 hover:opacity-100'
                                }`}
                              >
                                <img
                                  src={url}
                                  alt={`${p.title} ${iIdx + 1}`}
                                  className="w-full h-full object-cover"
                                />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                    <div className="space-y-2 flex-1">
                      <h3 className="text-lg font-extrabold text-brand-dark font-display">
                        {p.title}
                      </h3>
                      {p.short_desc && (
                        <p className="text-sm text-gray-600 line-clamp-3">{p.short_desc}</p>
                      )}
                      {datasheet && (
                        <a
                          href={datasheet}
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
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href={`/productos/detalle/general/${p.id}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-colors"
                      >
                        <span>Ver Producto</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <Link
                        href="#contact"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-emerald-600 text-emerald-700 hover:bg-emerald-50 text-xs font-bold transition-colors"
                      >
                        <span>Cotizar</span>
                      </Link>
                    </div>
                  </div>
                </div>

                {highlightRows.length > 0 &&
                  highlightRows.some((r) => Boolean(r.value) || Boolean(r.isHeader)) && (
                    <div className="pt-2 border-t border-gray-100 space-y-2">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-700">
                        Características destacadas
                      </h4>
                      <div className="border border-gray-200 rounded-lg overflow-hidden text-xs sm:text-sm">
                        {highlightRows.map((row, idx) =>
                          row.isHeader ? (
                            <div
                              key={idx}
                              className="px-4 py-2.5 bg-white font-extrabold text-gray-900 border-b border-gray-200 last:border-b-0"
                            >
                              {row.label}
                            </div>
                          ) : (
                            <div
                              key={idx}
                              className="grid grid-cols-1 sm:grid-cols-12 border-b border-gray-200 last:border-b-0"
                            >
                              <div className="sm:col-span-5 bg-[#eff2f6] px-4 py-2.5 font-bold text-gray-800 sm:border-r border-gray-200">
                                {row.label}
                              </div>
                              <div className="sm:col-span-7 bg-white px-4 py-2.5 text-gray-700">
                                {row.value}
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  )}

                {specRows.length > 0 && (
                  <div className="pt-2 border-t border-gray-100 space-y-2">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-700">
                      Especificaciones Técnicas
                    </h4>
                    <div className="border border-gray-200 rounded-lg overflow-hidden text-xs sm:text-sm">
                      {specRows.map((row, idx) =>
                        row.isHeader ? (
                          <div
                            key={idx}
                            className="px-4 py-2.5 bg-white font-extrabold text-gray-900 border-b border-gray-200 last:border-b-0"
                          >
                            {row.label}
                          </div>
                        ) : (
                          <div
                            key={idx}
                            className="grid grid-cols-1 sm:grid-cols-12 border-b border-gray-200 last:border-b-0"
                          >
                            <div className="sm:col-span-5 bg-[#eff2f6] px-4 py-2.5 font-bold text-gray-800 sm:border-r border-gray-200">
                              {row.label}
                            </div>
                            <div className="sm:col-span-7 bg-white px-4 py-2.5 text-gray-700">
                              {row.value}
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
