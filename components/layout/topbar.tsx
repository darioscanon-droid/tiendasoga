'use client';

import React, { useEffect, useState } from 'react';
import { Phone, Mail, Clock, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';

interface TopBarConfig {
  visible?: boolean;
  phone?: string;
  email?: string;
  schedule?: string;
  address?: string;
  badgeText?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  linkedinUrl?: string;
}

export function TopBar() {
  const [cfg, setCfg] = useState<TopBarConfig>({});

  useEffect(() => {
    let active = true;
    fetch('/api/settings')
      .then((r) => r.json())
      .then((json) => {
        if (!active || !json?.success || !Array.isArray(json.data)) return;
        const entry = json.data.find((s: { key?: string }) => s.key === 'topbar_config');
        if (entry?.value && typeof entry.value === 'object') {
          setCfg(entry.value as TopBarConfig);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  if (cfg.visible === false) return null;

  const phone = cfg.phone !== undefined ? cfg.phone : '316 5321122';
  const email = cfg.email !== undefined ? cfg.email : 'Ventas@electromanfer.com';
  const schedule = cfg.schedule !== undefined ? cfg.schedule : 'Lun - Sáb: 7:00 AM - 6:00 PM';
  const address = cfg.address !== undefined ? cfg.address : 'Calle 2 No. 25A- 55 BOGOTA';
  const badgeText = cfg.badgeText !== undefined ? cfg.badgeText : 'Certificación Eco-Sostenible';
  const instagramUrl = cfg.instagramUrl !== undefined ? cfg.instagramUrl : 'https://instagram.com';
  const facebookUrl = cfg.facebookUrl !== undefined ? cfg.facebookUrl : 'https://facebook.com';
  const linkedinUrl = cfg.linkedinUrl !== undefined ? cfg.linkedinUrl : 'https://linkedin.com';

  return (
    <div className="bg-brand-dark text-gray-300 text-xs py-2.5 border-b border-brand-forest/40 hidden lg:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Contact info */}
        <div className="flex items-center space-x-6">
          {phone && (
            <a
              href={`tel:${phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-1.5 hover:text-brand-emerald transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-brand-gold" />
              <span className="font-medium">{phone}</span>
            </a>
          )}
          {email && (
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-1.5 hover:text-brand-emerald transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-brand-gold" />
              <span>{email}</span>
            </a>
          )}
          {schedule && (
            <div className="flex items-center gap-1.5 text-gray-400">
              <Clock className="w-3.5 h-3.5 text-brand-gold" />
              <span>{schedule}</span>
            </div>
          )}
          {address && (
            <div className="flex items-center gap-1.5 text-gray-400">
              <MapPin className="w-3.5 h-3.5 text-brand-gold" />
              <span>{address}</span>
            </div>
          )}
        </div>

        {/* Social and quick tags */}
        <div className="flex items-center space-x-4">
          {badgeText && <span className="text-gray-400">{badgeText}</span>}
          <div className="flex items-center space-x-2.5 text-gray-400">
            {instagramUrl && (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-brand-gold transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            )}
            {facebookUrl && (
              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-brand-gold transition-colors"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
            )}
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-brand-gold transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
