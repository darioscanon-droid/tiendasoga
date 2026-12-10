import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { LayoutDashboard, MessageSquare, Layers, ArrowLeft, ShieldCheck } from 'lucide-react';

export const metadata = {
  title: 'Panel Administrativo | TIENDA SOGA',
  description: 'Gestión interna de leads comerciales, solicitudes técnicas y servicios.',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Admin Header */}
      <header className="bg-brand-dark text-white border-b border-brand-forest/60 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative w-9 h-9 rounded-lg overflow-hidden bg-white p-0.5 border border-white/20 shadow-sm flex items-center justify-center">
                <Image
                  src="/images/logo.jpg"
                  alt="Logo Tienda Soga Admin"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="font-display font-black text-lg text-white">
                TIENDA SOGA<span className="text-brand-gold">.</span> Admin
              </span>
            </Link>

            <div className="hidden md:flex items-center space-x-1 text-xs">
              <span className="px-2.5 py-1 rounded bg-brand-forest text-brand-mint font-semibold">
                Enterprise Backoffice
              </span>
              <span className="text-gray-400">• Entorno Seguro</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Link
              href="/"
              className="text-xs font-semibold text-gray-300 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-brand-forest/80 hover:bg-brand-forest transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Ver Sitio Web Público</span>
            </Link>

            <div className="flex items-center gap-2 text-xs text-gray-300">
              <div className="w-8 h-8 rounded-full bg-brand-forest flex items-center justify-center text-brand-gold font-bold">
                SA
              </div>
              <div className="hidden sm:block text-left">
                <span className="font-semibold block leading-tight">Admin Comercial</span>
                <span className="text-[10px] text-gray-400 block">Supabase Auth</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
