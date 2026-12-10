import React from 'react';
import Image from 'next/image';
import { Leaf, Recycle } from 'lucide-react';

interface StatItem {
  icon: string;
  value: string;
  title: string;
  subtitle: string;
}

const STATS_DATA: StatItem[] = [
  {
    icon: '/images/stat-proyectos.png',
    value: '100',
    title: 'Proyectos',
    subtitle: 'Completos',
  },
  {
    icon: '/images/stat-equipo.png',
    value: '8',
    title: 'Nuestro',
    subtitle: 'Equipo',
  },
  {
    icon: '/images/stat-premios.png',
    value: '5',
    title: 'Premios',
    subtitle: 'ganados',
  },
  {
    icon: '/images/stat-clientes.png',
    value: '30',
    title: 'Clientes',
    subtitle: 'satisfechos',
  },
];

export function StatsCounterSection() {
  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-[#182818]">
      {/* Background Image: Soil, succulents, gardening tools */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/stats-clean-bg.jpg"
          alt="Textura de fondo tierra y plantas"
          fill
          priority
          quality={100}
          className="object-cover object-center"
        />
        {/* Soft dark overlay to ensure maximum contrast and readability */}
        <div className="absolute inset-0 bg-[#0d170d]/50 backdrop-blur-[0.5px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Heading text */}
          <div className="lg:col-span-5 text-left space-y-3">
            {/* Tag / Badge */}
            <div className="inline-flex items-center gap-2">
              <Leaf className="w-4 h-4 fill-emerald-500 text-emerald-500" />
              <span className="text-[11px] sm:text-xs font-black tracking-widest text-emerald-400 uppercase">
                TIENDA SOGA
              </span>
            </div>

            {/* Main Title with Recycle Icon */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-display leading-[1.15] tracking-tight">
              <span className="inline-flex items-center gap-2.5">
                <Recycle className="w-8 h-8 sm:w-10 sm:h-10 text-emerald-400 shrink-0 inline-block align-middle" />
                <span>Soluciones</span>
              </span>
              <br />
              <span>ambientales</span>
              <br />
              <span>inteligentes para</span>
              <br />
              <span>empresas</span>
              <br />
              <span>responsables.</span>
            </h2>
          </div>

          {/* Right Column: 4 Stat Cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {STATS_DATA.map((item, idx) => (
                <div
                  key={idx}
                  className="group flex flex-col items-center text-center cursor-pointer"
                >
                  {/* White Rounded Card with Green Outline Icon */}
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-2xl shadow-xl p-3 flex items-center justify-center transition-all duration-300 transform group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-emerald-500/30 group-hover:-translate-y-1">
                    <div className="relative w-full h-full">
                      <Image
                        src={item.icon}
                        alt={`${item.title} ${item.subtitle}`}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>

                  {/* Counter Value */}
                  <span className="mt-4 text-2xl sm:text-3xl font-black text-white font-display tracking-tight group-hover:text-emerald-400 transition-colors">
                    {item.value}
                  </span>

                  {/* Labels */}
                  <span className="text-xs sm:text-sm font-semibold text-gray-200 block leading-tight mt-1">
                    {item.title}
                  </span>
                  <span className="text-[11px] sm:text-xs text-gray-300 block leading-tight">
                    {item.subtitle}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
