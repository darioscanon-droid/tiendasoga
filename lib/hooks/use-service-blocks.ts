'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export interface ServiceBlockOverride {
  title?: string;
  desc?: string;
  image?: string;
}

export function useServiceBlocks() {
  const pathname = usePathname();
  const [blocks, setBlocks] = useState<ServiceBlockOverride[]>([]);

  useEffect(() => {
    if (!pathname) return;
    let active = true;
    fetch('/api/settings')
      .then((r) => r.json())
      .then((json) => {
        if (!active || !json?.success || !Array.isArray(json.data)) return;
        const entry = json.data.find((s: { key?: string }) => s.key === 'service_blocks');
        const map = (entry?.value || {}) as Record<string, ServiceBlockOverride[]>;
        const slug = pathname.split('/').filter(Boolean).pop() || '';
        const found = map[pathname] || map[slug];
        if (Array.isArray(found)) {
          setBlocks(found);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  function applyBlockOverrides<
    T extends {
      title: string;
      desc?: string;
      description?: string;
      frontImage?: string;
      image?: string;
      imageSrc?: string;
      badgeLines?: string[];
    }
  >(cards: T[]): T[] {
    if (!blocks.length) return cards;
    return cards.map((card, index) => {
      const ov = blocks[index];
      if (!ov) return card;
      const next = { ...card };
      if (ov.title && ov.title.trim()) {
        next.title = ov.title.trim();
        if (Array.isArray(next.badgeLines)) {
          next.badgeLines = [ov.title.trim()];
        }
      }
      if (ov.desc && ov.desc.trim()) {
        if ('desc' in next) next.desc = ov.desc.trim();
        if ('description' in next) next.description = ov.desc.trim();
      }
      if (ov.image && ov.image.trim()) {
        if ('frontImage' in next) next.frontImage = ov.image.trim();
        if ('image' in next) next.image = ov.image.trim();
        if ('imageSrc' in next) next.imageSrc = ov.image.trim();
      }
      return next;
    });
  }

  return { blocks, applyBlockOverrides };
}
