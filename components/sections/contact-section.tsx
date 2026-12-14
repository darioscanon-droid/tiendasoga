'use client';

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  FileText,
} from 'lucide-react';
import { leadContactSchema, LeadContactInput } from '@/lib/schemas';
import { SERVICES_DATA } from '@/lib/data/initial-data';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<string | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [contactCfg, setContactCfg] = useState<{
    visible?: boolean;
    badgeText?: string;
    title?: string;
    subtitle?: string;
    officeTitle?: string;
    officeDesc?: string;
    address?: string;
    phoneMobile?: string;
    phonePbx?: string;
  }>({});

  useEffect(() => {
    let active = true;
    fetch('/api/settings')
      .then((r) => r.json())
      .then((json) => {
        if (!active || !json?.success || !Array.isArray(json.data)) return;
        const entry = json.data.find((s: { key?: string }) => s.key === 'contact_section_config');
        if (entry?.value && typeof entry.value === 'object') {
          setContactCfg(entry.value);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<LeadContactInput>({
    resolver: zodResolver(leadContactSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      serviceId: SERVICES_DATA[0].id,
      address: '',
      propertyType: 'residential',
      estimatedAreaM2: 0,
      message: '',
      privacyAccepted: true,
      honeypot: '',
    },
  });

  // Listen to prefill events from calculator or services
  useEffect(() => {
    const handlePrefill = (e: Event) => {
      const customEvent = e as CustomEvent<{
        serviceId?: string;
        propertyType?: 'residential' | 'commercial' | 'rural' | 'urban_terrace';
        areaM2?: number;
        estimatedBudget?: string;
      }>;
      if (customEvent.detail) {
        if (customEvent.detail.serviceId) setValue('serviceId', customEvent.detail.serviceId);
        if (customEvent.detail.propertyType) setValue('propertyType', customEvent.detail.propertyType);
        if (customEvent.detail.areaM2) setValue('estimatedAreaM2', customEvent.detail.areaM2);
        if (customEvent.detail.estimatedBudget) {
          setValue(
            'message',
            `Estimación calculada: ${customEvent.detail.estimatedBudget} para ${customEvent.detail.areaM2} m². Deseo agendar una visita técnica para formalizar el proyecto.`
          );
        }
      }
    };

    window.addEventListener('gardon:prefill-contact', handlePrefill);
    return () => window.removeEventListener('gardon:prefill-contact', handlePrefill);
  }, [setValue]);

  const onSubmit = async (data: LeadContactInput) => {
    setIsSubmitting(true);
    setSubmissionSuccess(null);
    setSubmissionError(null);

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || 'Ocurrió un error al enviar el formulario.');
      }

      setSubmissionSuccess(
        '¡Solicitud radicada con éxito! Su número de radicado es ' +
          json.data.id +
          '. Nuestro equipo de ingeniería se pondrá en contacto dentro de las próximas 24 horas hábiles.'
      );
      reset();
    } catch (err: unknown) {
      if (err instanceof Error) {
        setSubmissionError(err.message);
      } else {
        setSubmissionError('Error de conexión con el servidor. Por favor contáctenos por teléfono.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  if (contactCfg.visible === false) return null;

  const badgeText = contactCfg.badgeText !== undefined ? contactCfg.badgeText : 'Canal Directo de Asesoría Técnica';
  const mainTitle = contactCfg.title !== undefined ? contactCfg.title : 'Asesoría especializada con nuestros profesionales.';
  const mainSubtitle = contactCfg.subtitle !== undefined ? contactCfg.subtitle : 'Diligencie el formulario para una asesoría técnica con nuestros profesionales';
  const officeTitle = contactCfg.officeTitle !== undefined ? contactCfg.officeTitle : 'Oficina Principal';
  const officeDesc = contactCfg.officeDesc !== undefined ? contactCfg.officeDesc : 'Atendemos proyectos de energía solar, asesoría especializada, diseño e instalación de paneles solares, así como soluciones y servicios ambientales para empresas.';
  const address = contactCfg.address !== undefined ? contactCfg.address : 'Calle 2 No. 25A- 55 BOGOTA';
  const phoneMobile = contactCfg.phoneMobile !== undefined ? contactCfg.phoneMobile : 'Móvil / WhatsApp: 316 5321122';

  return (
    <section id="contact" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          {badgeText && (
            <Badge variant="gold" className="mb-3">
              {badgeText}
            </Badge>
          )}
          {mainTitle && (
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brand-dark tracking-tight font-display">
              {mainTitle}
            </h2>
          )}
          {mainSubtitle && (
            <p className="mt-4 text-base text-gray-600 leading-relaxed">
              {mainSubtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details & Office info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-brand-cream/80 border border-brand-200 rounded-3xl p-8 space-y-6">
              {officeTitle && (
                <h3 className="text-2xl font-bold text-brand-dark font-display">
                  {officeTitle}
                </h3>
              )}
              {officeDesc && (
                <p className="text-sm text-gray-600 leading-relaxed">
                  {officeDesc}
                </p>
              )}

              <div className="space-y-4 pt-2">
                {address && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-forest text-brand-gold flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                        Dirección Sede Bogotá
                      </span>
                      <span className="text-sm font-semibold text-brand-dark block">
                        {address}
                      </span>
                    </div>
                  </div>
                )}

                {phoneMobile && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-forest text-brand-gold flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                        Líneas de Atención
                      </span>
                      <a href="tel:+573165321122" className="text-sm font-semibold text-brand-dark hover:underline block">
                        {phoneMobile}
                      </a>
                      <a href="tel:+576019142100" className="text-xs text-gray-500 hover:underline block">
                        {contactCfg.phonePbx !== undefined ? contactCfg.phonePbx : 'PBX: 601 9142100'}
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-forest text-brand-gold flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                      Correos Corporativos
                    </span>
                    <a href="mailto:Ventas@electromanfer.com" className="text-sm font-semibold text-brand-dark hover:underline block">
                      Ventas@electromanfer.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-forest text-brand-gold flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block">
                      Horarios de Servicio Técnico
                    </span>
                    <span className="text-sm font-semibold text-brand-dark block">
                      Lunes a Viernes: 7:00 AM a 6:00 PM
                    </span>
                    <span className="text-xs text-gray-500">Sábados: 8:00 AM a 2:00 PM</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-brand-100 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-brand-leaf shrink-0" />
                <span className="text-xs text-gray-600">
                  Cumplimiento estricto de la <strong>Ley 1581 de 2012</strong> de Protección de Datos Personales. Sus datos nunca serán cedidos a terceros.
                </span>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-gray-200 rounded-3xl p-8 sm:p-10 shadow-soft">
              <h3 className="text-2xl font-bold text-brand-dark font-display mb-2">
                Solicitud de Cotización & Visita
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 mb-6">
                Complete los siguientes campos para preparar la propuesta técnica preliminar.
              </p>

              {/* Feedback Banners */}
              {submissionSuccess && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs sm:text-sm flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">¡Solicitud recibida!</p>
                    <p className="mt-1 leading-relaxed">{submissionSuccess}</p>
                  </div>
                </div>
              )}

              {submissionError && (
                <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-300 text-rose-900 text-xs sm:text-sm flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Error al procesar la solicitud</p>
                    <p className="mt-1 leading-relaxed">{submissionError}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                {/* Honeypot for bot protection */}
                <input
                  type="text"
                  {...register('honeypot')}
                  style={{ display: 'none' }}
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Nombre Completo *
                    </label>
                    <input
                      type="text"
                      placeholder="Ej. Ing. Mateo Rodríguez"
                      {...register('fullName')}
                      className={`w-full bg-gray-50 border rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:ring-2 ${
                        errors.fullName ? 'border-rose-500 focus:ring-rose-400' : 'border-gray-200 focus:ring-brand-emerald'
                      }`}
                    />
                    {errors.fullName && (
                      <span className="text-[11px] text-rose-600 mt-1 block">
                        {errors.fullName.message}
                      </span>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      placeholder="nombre@empresa.com"
                      {...register('email')}
                      className={`w-full bg-gray-50 border rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:ring-2 ${
                        errors.email ? 'border-rose-500 focus:ring-rose-400' : 'border-gray-200 focus:ring-brand-emerald'
                      }`}
                    />
                    {errors.email && (
                      <span className="text-[11px] text-rose-600 mt-1 block">
                        {errors.email.message}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Teléfono de Contacto (WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      placeholder="+57 300 123 4567"
                      {...register('phone')}
                      className={`w-full bg-gray-50 border rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:ring-2 ${
                        errors.phone ? 'border-rose-500 focus:ring-rose-400' : 'border-gray-200 focus:ring-brand-emerald'
                      }`}
                    />
                    {errors.phone && (
                      <span className="text-[11px] text-rose-600 mt-1 block">
                        {errors.phone.message}
                      </span>
                    )}
                  </div>

                  {/* Service selection */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                      Servicio de Interés *
                    </label>
                    <select
                      {...register('serviceId')}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-brand-emerald"
                    >
                      {SERVICES_DATA.map((srv) => (
                        <option key={srv.id} value={srv.id}>
                          {srv.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Dirección */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Dirección *
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Calle 123 # 45-67, Barrio / Municipio"
                    {...register('address')}
                    className={`w-full bg-gray-50 border rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:ring-2 ${
                      errors.address ? 'border-rose-500 focus:ring-rose-400' : 'border-gray-200 focus:ring-brand-emerald'
                    }`}
                  />
                  {errors.address && (
                    <span className="text-[11px] text-rose-600 mt-1 block">
                      {errors.address.message}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                    Detalles del Proyecto o Estado Actual del Terreno *
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describa brevemente el estado actual del espacio, si cuenta con toma de agua cercana, pendientes, y el resultado que desea alcanzar..."
                    {...register('message')}
                    className={`w-full bg-gray-50 border rounded-xl px-4 py-2.5 text-xs sm:text-sm text-gray-900 focus:outline-none focus:ring-2 ${
                      errors.message ? 'border-rose-500 focus:ring-rose-400' : 'border-gray-200 focus:ring-brand-emerald'
                    }`}
                  />
                  {errors.message && (
                    <span className="text-[11px] text-rose-600 mt-1 block">
                      {errors.message.message}
                    </span>
                  )}
                </div>

                {/* Privacy check Ley 1581 */}
                <div className="pt-2">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      {...register('privacyAccepted')}
                      className="w-4 h-4 rounded text-brand-forest focus:ring-brand-emerald mt-0.5 shrink-0"
                    />
                    <span className="text-xs text-gray-600 leading-normal">
                      Autorizo de manera libre, previa y voluntaria a Tienda Soga para el tratamiento de mis datos personales de conformidad con la{' '}
                      <button
                        type="button"
                        onClick={() => setIsPrivacyModalOpen(true)}
                        className="text-brand-forest font-bold hover:underline"
                      >
                        Ley 1581 de 2012 y su Política de Tratamiento de Información
                      </button>
                      . *
                    </span>
                  </label>
                  {errors.privacyAccepted && (
                    <span className="text-[11px] text-rose-600 mt-1 block">
                      {errors.privacyAccepted.message}
                    </span>
                  )}
                </div>

                {/* Submit button */}
                <div className="pt-4">
                  <Button
                    type="submit"
                    variant="gold"
                    size="lg"
                    isLoading={isSubmitting}
                    className="w-full justify-center font-bold text-base shadow-lg"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    <span>Radicar Solicitud de Cotización</span>
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy Policy Modal */}
      {isPrivacyModalOpen && (
        <Modal
          isOpen={isPrivacyModalOpen}
          onClose={() => setIsPrivacyModalOpen(false)}
          title="Política de Tratamiento de Datos Personales"
          description="En cumplimiento de la Ley Estatutaria 1581 de 2012 y Decreto 1377 de 2013 de la República de Colombia."
          maxWidth="lg"
        >
          <div className="space-y-4 text-xs text-gray-700 leading-relaxed max-h-[60vh] overflow-y-auto pr-2">
            <p>
              <strong>1. Responsable del Tratamiento:</strong> Tienda Soga, con domicilio en la ciudad de Bogotá D.C., Colombia.
            </p>
            <p>
              <strong>2. Finalidad de la Recolección:</strong> Los datos personales suministrados a través de este formulario serán utilizados única y exclusivamente para:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Elaborar cotizaciones técnicas, memorias de cálculo y propuestas comerciales.</li>
              <li>Coordinar visitas de inspección técnica en el predio indicado.</li>
              <li>Contactar al titular mediante canales telefónicos, mensajería instantánea (WhatsApp) o correo electrónico para el seguimiento del proyecto.</li>
              <li>Cumplir con las obligaciones legales y tributarias aplicables.</li>
            </ul>
            <p>
              <strong>3. Derechos del Titular:</strong> Como titular de sus datos personales, tiene derecho a conocer, actualizar, rectificar y suprimir sus datos en cualquier momento mediante solicitud formal remitida a: <code>privacidad@gardon.com.co</code>.
            </p>
            <p>
              <strong>4. Confidencialidad:</strong> GARDON garantiza que no comparte, vende ni arrienda bases de datos a terceros con fines publicitarios no autorizados.
            </p>
            <div className="pt-3 flex justify-end">
              <Button variant="primary" size="sm" onClick={() => setIsPrivacyModalOpen(false)}>
                Entendido y de Acuerdo
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
