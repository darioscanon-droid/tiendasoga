'use client';

import React, { useState, useId } from 'react';
import { Calculator, ArrowRight, CheckCircle2, Sparkles, HelpCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { SERVICES_DATA } from '@/lib/data/initial-data';

export function QuoteCalculatorSection() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('srv-1');
  const [areaM2, setAreaM2] = useState<number>(80);
  const [propertyType, setPropertyType] = useState<string>('residential');
  const [needsIrrigation, setNeedsIrrigation] = useState<boolean>(true);
  const [needs3dRender, setNeeds3dRender] = useState<boolean>(true);

  // Unit prices per m2 base
  const rateTable: Record<string, number> = {
    'srv-1': 22000, // Diseño Paisajismo 3D
    'srv-2': 5500,  // Mantenimiento
    'srv-3': 28000, // Riego
    'srv-4': 18000, // Arboricultura
    'srv-5': 65000, // Hardscaping
    'srv-6': 140000,// Techos verdes / muros
  };

  const propertyMultiplier: Record<string, number> = {
    residential: 1.0,
    commercial: 1.15,
    rural: 0.95,
    urban_terrace: 1.25,
  };

  const baseRate = rateTable[selectedServiceId] || 20000;
  const propMult = propertyMultiplier[propertyType] || 1.0;

  // Add-ons
  const irrigationAddon = needsIrrigation && selectedServiceId !== 'srv-3' ? areaM2 * 12000 : 0;
  const renderAddon = needs3dRender && selectedServiceId !== 'srv-1' ? 850000 : 0;

  const calculatedBase = areaM2 * baseRate * propMult;
  const totalEstimated = Math.round(calculatedBase + irrigationAddon + renderAddon);

  const selectedService = SERVICES_DATA.find((s) => s.id === selectedServiceId);

  const handleApplyToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      // Dispatch custom event to prefill contact form
      window.dispatchEvent(
        new CustomEvent('gardon:prefill-contact', {
          detail: {
            serviceId: selectedServiceId,
            propertyType,
            areaM2,
            estimatedBudget: formatCurrency(totalEstimated),
          },
        })
      );
    }
  };

  return (
    <section id="calculator" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-brand-cream/80 border border-brand-200/80 rounded-3xl p-8 sm:p-12 shadow-card">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="gold" className="mb-3">
              Herramienta de Simulación Transparente
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight font-display">
              Calculador Orientativo de Presupuesto
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Estima en tiempo real el valor de inversión para tu proyecto de acuerdo al metraje y requerimientos específicos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Controls */}
            <div className="md:col-span-7 space-y-6">
              {/* Service Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-dark mb-2">
                  1. Servicio Principal Requerido
                </label>
                <select
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full bg-white border border-gray-300 rounded-xl px-4 py-2.5 text-sm font-medium text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-emerald"
                >
                  {SERVICES_DATA.map((srv) => (
                    <option key={srv.id} value={srv.id}>
                      {srv.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Property Type Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-dark mb-2">
                  2. Tipo de Inmueble
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'residential', label: 'Residencial' },
                    { id: 'commercial', label: 'Corporativo / Comercial' },
                    { id: 'rural', label: 'Finca / Rural' },
                    { id: 'urban_terrace', label: 'Terraza / Cubierta' },
                  ].map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPropertyType(p.id)}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-all text-left ${
                        propertyType === p.id
                          ? 'bg-brand-forest text-white border-brand-forest shadow-sm'
                          : 'bg-white text-gray-700 border-gray-200 hover:border-brand-emerald'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Area Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label htmlFor="area-slider" className="text-xs font-bold uppercase tracking-wider text-brand-dark">
                    3. Superficie Aproximada:
                  </label>
                  <span className="text-base font-extrabold text-brand-forest">
                    {areaM2} m²
                  </span>
                </div>
                <input
                  id="area-slider"
                  type="range"
                  min="15"
                  max="1500"
                  step="5"
                  value={areaM2}
                  onChange={(e) => setAreaM2(Number(e.target.value))}
                  aria-label="Superficie aproximada en metros cuadrados"
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-forest"
                />
                <div className="flex justify-between text-[10px] text-gray-600 mt-1">
                  <span>15 m² (Terraza/Jardín pequeño)</span>
                  <span>500 m²</span>
                  <span>1.500+ m² (Campus/Lote)</span>
                </div>
              </div>

              {/* Addons checkboxes */}
              <div className="space-y-2 pt-2 border-t border-gray-200">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={needsIrrigation}
                    onChange={(e) => setNeedsIrrigation(e.target.checked)}
                    className="w-4 h-4 rounded text-brand-forest focus:ring-brand-emerald"
                  />
                  <span className="text-xs text-gray-700">
                    Incluir automatización de riego con sensores pluviométricos (+ahorro de agua)
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={needs3dRender}
                    onChange={(e) => setNeeds3dRender(e.target.checked)}
                    className="w-4 h-4 rounded text-brand-forest focus:ring-brand-emerald"
                  />
                  <span className="text-xs text-gray-700">
                    Incluir modelado y renderizado 3D de alta definición
                  </span>
                </label>
              </div>
            </div>

            {/* Result Card */}
            <div className="md:col-span-5 bg-white border border-brand-200 rounded-2xl p-6 shadow-md flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-2 text-brand-leaf font-bold text-xs uppercase tracking-wider mb-2">
                  <Calculator className="w-4 h-4 text-brand-gold" />
                  <span>Presupuesto Estimado</span>
                </div>

                <div className="text-3xl font-black text-brand-forest font-display tracking-tight my-2">
                  {formatCurrency(totalEstimated)}
                </div>

                <div className="text-[11px] text-gray-600 space-y-1 mb-4">
                  <p>• Servicio: {selectedService?.title}</p>
                  <p>• Área calculada: {areaM2} m²</p>
                  <p>• Incluye visita técnica diagnóstica inicial sin costo</p>
                </div>

                <div className="p-3 bg-brand-50 rounded-xl border border-brand-100 text-[11px] text-brand-forest leading-relaxed">
                  *Nota: Esta estimación es orientativa y puede variar según la pendiente topográfica, la presencia de rocas y la calidad inicial del suelo.
                </div>
              </div>

              <div className="pt-6">
                <Button
                  onClick={handleApplyToContact}
                  variant="gold"
                  size="md"
                  className="w-full justify-center font-bold gap-2 shadow-md"
                >
                  <span>Formalizar esta Cotización</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
