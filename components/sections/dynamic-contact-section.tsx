'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ContactSection } from '@/components/sections/contact-section';

export function DynamicContactSection({ alreadyRendered = false }: { alreadyRendered?: boolean }) {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState<boolean | null>(null);

  useEffect(() => {
    if (!pathname) return;
    let active = true;
    fetch('/api/settings')
      .then((r) => r.json())
      .then((json) => {
        if (!active || !json?.success || !Array.isArray(json.data)) return;
        const entry = json.data.find((s: { key?: string }) => s.key === 'service_contact_module');
        const map = (entry?.value || {}) as Record<string, { enabled?: boolean }>;
        const slug = pathname.split('/').filter(Boolean).pop() || '';
        const found = map[pathname] || map[slug];
        if (found && typeof found.enabled === 'boolean') {
          setEnabled(found.enabled);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [pathname]);

  if (alreadyRendered) return null;
  if (enabled !== true) return null;

  return (
    <section className="border-t border-gray-200">
      <ContactSection />
    </section>
  );
}
