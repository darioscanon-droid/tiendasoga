'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { DynamicAsesoriaBlocks } from '@/components/sections/dynamic-asesoria-blocks';
import { DynamicNuestrosServicios } from '@/components/sections/dynamic-nuestros-servicios';
import { DynamicCasosExito } from '@/components/sections/dynamic-casos-exito';
import { DynamicCtaBanners } from '@/components/sections/dynamic-cta-banners';
import { DynamicWorkProcess } from '@/components/sections/dynamic-work-process';

export type BlockSectionKey = 'asesoria' | 'nuestros' | 'casos' | 'cta' | 'work_process';

export const DEFAULT_BLOCK_ORDER: BlockSectionKey[] = [
  'asesoria',
  'nuestros',
  'casos',
  'cta',
  'work_process',
];

const ROUTE_ALIAS_MAP: Record<string, string> = {
  'lamparas-solares': 'lamparas-solares-alumbrado-publico',
  'paneles-solares': 'energia-solar-paneles-kits',
  'linea-solar': 'linea-solar',
  'kit-solar': 'kit-solar',
};

export function OrderedDynamicBlocks() {
  const pathname = usePathname();
  const [order, setOrder] = useState<BlockSectionKey[]>(DEFAULT_BLOCK_ORDER);

  useEffect(() => {
    if (!pathname) return;
    let active = true;
    fetch('/api/settings')
      .then((r) => r.json())
      .then((json) => {
        if (!active || !json?.success || !Array.isArray(json.data)) return;
        const entry = json.data.find((s: { key?: string }) => s.key === 'service_block_order');
        const map = (entry?.value || {}) as Record<string, BlockSectionKey[]>;
        const slug = pathname.split('/').filter(Boolean).pop() || '';
        const aliasSlug = ROUTE_ALIAS_MAP[slug] || '';
        const found = map[pathname] || map[slug] || (aliasSlug ? map[aliasSlug] : undefined);
        if (Array.isArray(found) && found.length > 0) {
          const valid = found.filter((k): k is BlockSectionKey =>
            DEFAULT_BLOCK_ORDER.includes(k)
          );
          const missing = DEFAULT_BLOCK_ORDER.filter((k) => !valid.includes(k));
          setOrder([...valid, ...missing]);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  return (
    <>
      {order.map((key) => {
        switch (key) {
          case 'asesoria':
            return <DynamicAsesoriaBlocks key="asesoria" />;
          case 'nuestros':
            return <DynamicNuestrosServicios key="nuestros" />;
          case 'casos':
            return <DynamicCasosExito key="casos" />;
          case 'cta':
            return <DynamicCtaBanners key="cta" />;
          case 'work_process':
            return <DynamicWorkProcess key="work_process" />;
          default:
            return null;
        }
      })}
    </>
  );
}
