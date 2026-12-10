import React from 'react';
import { Phone, Mail, Clock, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';

export function TopBar() {
  return (
    <div className="bg-brand-dark text-gray-300 text-xs py-2.5 border-b border-brand-forest/40 hidden lg:block">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Contact info */}
        <div className="flex items-center space-x-6">
          <a
            href="tel:+573165321122"
            className="flex items-center gap-1.5 hover:text-brand-emerald transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-brand-gold" />
            <span className="font-medium">316 5321122</span>
          </a>
          <a
            href="mailto:Ventas@electromanfer.com"
            className="flex items-center gap-1.5 hover:text-brand-emerald transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-brand-gold" />
            <span>Ventas@electromanfer.com</span>
          </a>
          <div className="flex items-center gap-1.5 text-gray-400">
            <Clock className="w-3.5 h-3.5 text-brand-gold" />
            <span>Lun - Sáb: 7:00 AM - 6:00 PM</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-400">
            <MapPin className="w-3.5 h-3.5 text-brand-gold" />
            <span>Calle 2 No. 25A- 55 BOGOTA</span>
          </div>
        </div>

        {/* Social and quick tags */}
        <div className="flex items-center space-x-4">
          <span className="text-gray-400">Certificación Eco-Sostenible</span>
          <div className="flex items-center space-x-2.5 text-gray-400">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hover:text-brand-gold transition-colors"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="hover:text-brand-gold transition-colors"
            >
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-brand-gold transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
