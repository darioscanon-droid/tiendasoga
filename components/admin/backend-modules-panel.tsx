'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Modal } from '@/components/ui/modal';
import {
  Package,
  FolderTree,
  Wrench,
  Users,
  FileSpreadsheet,
  MessageSquare,
  Settings,
  Shield,
  Activity,
  Plus,
  RefreshCw,
  Upload,
  Search,
  Edit,
  Trash2,
  Database,
  Copy,
  Power,
  ArrowUp,
  ArrowDown,
  GripVertical,
  LayoutTemplate,
  PanelBottom,
} from 'lucide-react';

type SubModule =
  | 'products'
  | 'categories'
  | 'services'
  | 'customers'
  | 'quotations'
  | 'messages'
  | 'settings'
  | 'header'
  | 'footer'
  | 'topbar'
  | 'contactenos'
  | 'nosotros'
  | 'users'
  | 'logs';

interface Props {
  accessToken: string | null;
}

export function BackendModulesPanel({ accessToken }: Props) {
  const [subModule, setSubModule] = useState<SubModule>('products');
  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const [customersList, setCustomersList] = useState<Record<string, unknown>[]>([]);
  const [categoriesList, setCategoriesList] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);

  // Create form fields
  const [f1, setF1] = useState('');
  const [f2, setF2] = useState('');
  const [f3, setF3] = useState('');
  const [f4, setF4] = useState('');
  const [f5, setF5] = useState('');
  const [prodSummary, setProdSummary] = useState('');
  const [prodHighlights, setProdHighlights] = useState('');
  const [prodHighlightRows, setProdHighlightRows] = useState<
    { label: string; value: string; isHeader?: boolean }[]
  >([
    { label: '', value: '' },
    { label: '', value: '' },
    { label: '', value: '' },
  ]);
  const [prodSpecs, setProdSpecs] = useState('');
  const [prodSpecRows, setProdSpecRows] = useState<
    { label: string; value: string; isHeader?: boolean }[]
  >([
    { label: '', value: '' },
    { label: '', value: '' },
    { label: '', value: '' },
  ]);
  const [prodDatasheetUrl, setProdDatasheetUrl] = useState('');
  const [prodImages, setProdImages] = useState<string[]>([]);
  const [prodComponents, setProdComponents] = useState('');
  const [prodWarranty, setProdWarranty] = useState('');
  const [uploading, setUploading] = useState(false);
  const [savingCreate, setSavingCreate] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState('');

  // Quotation creation fields
  const [quoteCustomerId, setQuoteCustomerId] = useState('');
  const [quoteItemDesc, setQuoteItemDesc] = useState('');
  const [quoteItemQty, setQuoteItemQty] = useState('1');
  const [quoteItemPrice, setQuoteItemPrice] = useState('0');
  const [quoteNotes, setQuoteNotes] = useState('');

  // Edit modal
  const [editingItem, setEditingItem] = useState<Record<string, unknown> | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editSlug, setEditSlug] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editSku, setEditSku] = useState('');
  const [editCategoryId, setEditCategoryId] = useState('');
  const [editSortOrder, setEditSortOrder] = useState('0');
  const [editImageUrl, setEditImageUrl] = useState('');
  const [editBanners, setEditBanners] = useState<string[]>([]);
  const [editBannerCtaText, setEditBannerCtaText] = useState('Solicitar Asesoría y Cotización');
  const [editBannerCtaHref, setEditBannerCtaHref] = useState('#contact');
  const [editBannerPhone, setEditBannerPhone] = useState('316 5321122');
  const [editFeatured, setEditFeatured] = useState(false);
  const [editHighlights, setEditHighlights] = useState('');
  const [editHighlightRows, setEditHighlightRows] = useState<
    { label: string; value: string; isHeader?: boolean }[]
  >([{ label: '', value: '' }]);
  const [editSpecs, setEditSpecs] = useState('');
  const [editSpecRows, setEditSpecRows] = useState<
    { label: string; value: string; isHeader?: boolean }[]
  >([{ label: '', value: '' }]);
  const [editDatasheetUrl, setEditDatasheetUrl] = useState('');
  const [editProdImages, setEditProdImages] = useState<string[]>([]);
  const [editComponents, setEditComponents] = useState('');
  const [editWarranty, setEditWarranty] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editStock, setEditStock] = useState('');
  const [editActive, setEditActive] = useState(true);
  const [editValueJson, setEditValueJson] = useState('');
  const [editBlocks, setEditBlocks] = useState<{ title: string; desc: string; image: string }[]>([
    { title: '', desc: '', image: '' },
    { title: '', desc: '', image: '' },
    { title: '', desc: '', image: '' },
  ]);
  const [editAsesoriaBlocks, setEditAsesoriaBlocks] = useState<
    { eyebrow: string; title: string; description: string; image: string; bulletsText: string }[]
  >([]);
  const [editNuestrosSubheading, setEditNuestrosSubheading] = useState(
    'Servicios de Asesoría a nuestros clientes'
  );
  const [editNuestrosBg, setEditNuestrosBg] = useState<'light' | 'dark'>('light');
  const [editNuestrosRows, setEditNuestrosRows] = useState<number>(2);
  const [editNuestrosFontSize, setEditNuestrosFontSize] = useState<'sm' | 'md' | 'lg' | 'xl'>('md');
  const [editGabHeading, setEditGabHeading] = useState('Marcación Reflectiva');
  const [editGabBg, setEditGabBg] = useState<'light' | 'dark'>('light');
  const [editGabCards, setEditGabCards] = useState<{ title: string; subtitle: string; imageSrc: string }[]>([]);
  const [editCasosEnabled, setEditCasosEnabled] = useState(false);
  const [editCasosEyebrow, setEditCasosEyebrow] = useState('CASOS DE ÉXITO');
  const [editCasosHeading, setEditCasosHeading] = useState(
    'Disfrute de nuestros increíbles proyectos recientemente finalizados'
  );
  const [editCasosCards, setEditCasosCards] = useState<{ title: string; tag: string; image: string }[]>([]);
  const [editBlockOrder, setEditBlockOrder] = useState<
    ('asesoria' | 'nuestros' | 'casos' | 'cta' | 'work_process')[]
  >(['asesoria', 'nuestros', 'casos', 'cta', 'work_process']);
  const [editNuestrosCards, setEditNuestrosCards] = useState<
    { title: string; description: string; image: string; detailsText: string }[]
  >([]);
  const [editCtaBanners, setEditCtaBanners] = useState<
    { eyebrow: string; quote: string; buttonText: string; buttonHref: string; image: string }[]
  >([]);
  const [editWorkProcessEnabled, setEditWorkProcessEnabled] = useState(false);
  const [editWorkProcessEyebrow, setEditWorkProcessEyebrow] = useState('CONSULTORÍA');
  const [editWorkProcessHeading, setEditWorkProcessHeading] = useState(
    'Nuestro proceso de trabajo en 4 pasos claros y efectivos'
  );
  const [editWorkSteps, setEditWorkSteps] = useState<{ title: string; subtitle: string; image: string }[]>([
    { title: 'Habla con experto', subtitle: 'Te asesoramos con nuestros expertos', image: '' },
    { title: 'Propuesta de diseño', subtitle: 'Diseñamos soluciones a la medida de tus necesidades.', image: '' },
    { title: 'Resultados confiables', subtitle: 'Un método simple para resultados confiables', image: '' },
    { title: 'Eficiencia y cumplimiento', subtitle: 'Eficiencia y cumplimiento', image: '' },
  ]);
  const [editContactModuleEnabled, setEditContactModuleEnabled] = useState(false);

  // Header Management Module state
  const [headerLogoUrl, setHeaderLogoUrl] = useState('/images/logo.jpg');
  const [headerBrandText, setHeaderBrandText] = useState('TIENDA SOGA');
  const [headerNavItems, setHeaderNavItems] = useState<
    { label: string; href: string; dropdownType?: 'services' | 'store'; visible: boolean }[]
  >([
    { label: 'Nosotros', href: '/#nosotros', visible: true },
    { label: 'Línea de Servicios SOGA', href: '/#servicios', dropdownType: 'services', visible: true },
    { label: 'Productos', href: '/#productos', dropdownType: 'store', visible: true },
    { label: 'Contáctenos', href: '/contacto', visible: true },
  ]);
  const [headerDragIdx, setHeaderDragIdx] = useState<number | null>(null);

  // Footer & Institutional Contact Module state
  const [footerLogoUrl, setFooterLogoUrl] = useState('/images/logo.jpg');
  const [footerBrandText, setFooterBrandText] = useState('TIENDA SOGA');
  const [footerDescription, setFooterDescription] = useState(
    'Líderes en soluciones ambientales, biofilia arquitectónica, energía solar, tratamiento de aguas y seguridad laboral en Colombia.'
  );
  const [footerCertText, setFooterCertText] = useState(
    '✦ Empresa Certificada ISO 14001 Medio Ambiente'
  );
  const [footerPhone, setFooterPhone] = useState('PBX: 601 9142100 • Cel: 316 5321122');
  const [footerEmail, setFooterEmail] = useState('Ventas@electromanfer.com');
  const [footerAddress, setFooterAddress] = useState('Calle 2 No. 25A- 55 BOGOTA');
  const [footerServicesTitle, setFooterServicesTitle] = useState('Línea de Servicios SOGA');
  const [footerContactTitle, setFooterContactTitle] = useState('Contacto & Sede');

  // SOGA TopBar state
  const [tbVisible, setTbVisible] = useState(true);
  const [tbPhone, setTbPhone] = useState('316 5321122');
  const [tbEmail, setTbEmail] = useState('Ventas@electromanfer.com');
  const [tbSchedule, setTbSchedule] = useState('Lun - Sáb: 7:00 AM - 6:00 PM');
  const [tbAddress, setTbAddress] = useState('Calle 2 No. 25A- 55 BOGOTA');
  const [tbBadgeText, setTbBadgeText] = useState('Certificación Eco-Sostenible');
  const [tbInstagram, setTbInstagram] = useState('https://instagram.com');
  const [tbFacebook, setTbFacebook] = useState('https://facebook.com');
  const [tbLinkedin, setTbLinkedin] = useState('https://linkedin.com');

  // Contáctenos (Canal Directo de Asesoría Técnica) state
  const [csVisible, setCsVisible] = useState(true);
  const [csBadgeText, setCsBadgeText] = useState('Canal Directo de Asesoría Técnica');
  const [csTitle, setCsTitle] = useState('Asesoría especializada con nuestros profesionales.');
  const [csSubtitle, setCsSubtitle] = useState(
    'Diligencie el formulario para una asesoría técnica con nuestros profesionales'
  );
  const [csOfficeTitle, setCsOfficeTitle] = useState('Oficina Principal');
  const [csOfficeDesc, setCsOfficeDesc] = useState(
    'Atendemos proyectos de energía solar, asesoría especializada, diseño e instalación de paneles solares, así como soluciones y servicios ambientales para empresas.'
  );
  const [csAddress, setCsAddress] = useState('Calle 2 No. 25A- 55 BOGOTA');
  const [csPhoneMobile, setCsPhoneMobile] = useState('Móvil / WhatsApp: 316 5321122');
  const [csPhonePbx, setCsPhonePbx] = useState('PBX: 601 9142100');
  const [footerServiceLinks, setFooterServiceLinks] = useState<
    { label: string; href: string; visible: boolean }[]
  >([
    { label: 'SG-SST - Seguridad y Salud Laboral', href: '/servicios/sg-sst-seguridad-salud-laboral', visible: true },
    { label: 'Limpieza Verde', href: '/servicios/limpieza-verde', visible: true },
    { label: 'Tratamiento de Aguas', href: '/servicios/tratamiento-de-aguas', visible: true },
    { label: 'Energía Solar (Paneles & Kits)', href: '/servicios/energia-solar-paneles-kits', visible: true },
    { label: 'Reciclaje & Bioingeniería', href: '/servicios/reciclaje-bioingenieria', visible: true },
    { label: 'Canecas Inoxidables', href: '/servicios/canecas-inoxidables', visible: true },
    { label: 'Contención & Montajes', href: '/servicios/contencion', visible: true },
    { label: 'Gabinetes de Seguridad', href: '/servicios/gabinetes-seguridad', visible: true },
    { label: 'Linternas Antiexplosión Fulton', href: '/servicios/linternas-antiexplosion-fulton', visible: true },
    { label: 'Absorbentes para Derrames', href: '/servicios/absorbentes-para-derrames', visible: true },
  ]);
  const [footerQuickLinks, setFooterQuickLinks] = useState<
    { label: string; href: string; visible: boolean }[]
  >([
    { label: 'Nosotros', href: '/#nosotros', visible: true },
    { label: 'Tienda de Productos & Soluciones', href: '/producto', visible: true },
    { label: 'Contáctenos & Cotización', href: '/contacto', visible: true },
    { label: 'Portal de Gestión Interna (Admin)', href: '/admin', visible: true },
  ]);

  const buildUrl = useCallback(() => {
    const q = searchQuery.trim() ? `&q=${encodeURIComponent(searchQuery.trim())}` : '';
    switch (subModule) {
      case 'products':
        return `/api/products?includeInactive=true&limit=200${q}`;
      case 'categories':
        return '/api/categories?includeInactive=true&limit=50';
      case 'services':
        return '/api/services?includeInactive=true&limit=50';
      case 'customers':
        return `/api/customers?limit=50${searchQuery.trim() ? `&q=${encodeURIComponent(searchQuery.trim())}` : ''}`;
      case 'quotations':
        return '/api/quotations?limit=50';
      case 'messages':
        return '/api/contact?limit=50';
      case 'settings':
      case 'header':
      case 'footer':
      case 'topbar':
      case 'contactenos':
      case 'nosotros':
        return '/api/settings';
      case 'users':
        return '/api/auth/users';
      case 'logs':
        return '/api/activity-logs?limit=50';
    }
  }, [subModule, searchQuery]);

  const loadData = useCallback(async () => {
    if (!accessToken) return;
    setLoading(true);
    setFeedback(null);
    try {
      const res = await fetch(buildUrl(), {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setFeedback(json.error || 'No se pudo consultar el módulo en Supabase.');
        setItems([]);
      } else {
        const rows = Array.isArray(json.data) ? json.data : [];
        setItems(rows);
        if (subModule === 'header') {
          const entry = rows.find((s: { key?: string }) => s.key === 'header_config');
          const cfg = entry?.value as
            | {
                logoUrl?: string;
                brandText?: string;
                navItems?: { label: string; href: string; dropdownType?: 'services' | 'store'; visible?: boolean }[];
              }
            | undefined;
          if (cfg) {
            if (cfg.logoUrl) setHeaderLogoUrl(cfg.logoUrl);
            if (cfg.brandText) setHeaderBrandText(cfg.brandText);
            if (Array.isArray(cfg.navItems) && cfg.navItems.length > 0) {
              setHeaderNavItems(
                cfg.navItems.map((it) => ({
                  label: it.label,
                  href: it.href,
                  ...(it.dropdownType ? { dropdownType: it.dropdownType } : {}),
                  visible: it.visible !== false,
                }))
              );
            }
          }
        }
        if (subModule === 'contactenos') {
          const entry = rows.find((s: { key?: string }) => s.key === 'contact_section_config');
          const ccfg = entry?.value as
            | {
                visible?: boolean;
                badgeText?: string;
                title?: string;
                subtitle?: string;
                officeTitle?: string;
                officeDesc?: string;
                address?: string;
                phoneMobile?: string;
                phonePbx?: string;
              }
            | undefined;
          if (ccfg) {
            setCsVisible(ccfg.visible !== false);
            if (ccfg.badgeText !== undefined) setCsBadgeText(ccfg.badgeText);
            if (ccfg.title !== undefined) setCsTitle(ccfg.title);
            if (ccfg.subtitle !== undefined) setCsSubtitle(ccfg.subtitle);
            if (ccfg.officeTitle !== undefined) setCsOfficeTitle(ccfg.officeTitle);
            if (ccfg.officeDesc !== undefined) setCsOfficeDesc(ccfg.officeDesc);
            if (ccfg.address !== undefined) setCsAddress(ccfg.address);
            if (ccfg.phoneMobile !== undefined) setCsPhoneMobile(ccfg.phoneMobile);
            if (ccfg.phonePbx !== undefined) setCsPhonePbx(ccfg.phonePbx);
          }
        }
        if (subModule === 'nosotros') {
          const entry = rows.find((s: { key?: string }) => s.key === 'nosotros_config');
          const ncfg = entry?.value as Record<string, unknown> | undefined;
          if (ncfg) {
            const banners = Array.isArray(ncfg.banners)
              ? (ncfg.banners as string[]).filter(Boolean)
              : typeof ncfg.banner_url === 'string' && ncfg.banner_url
                ? [ncfg.banner_url]
                : [];
            setEditBanners(banners.length > 0 ? banners : ['']);
            const blocks = Array.isArray(ncfg.blocks) ? (ncfg.blocks as { title: string; desc: string; image: string }[]) : [];
            setEditBlocks(
              blocks.length >= 3
                ? blocks
                : [
                    blocks[0] || { title: '', desc: '', image: '' },
                    blocks[1] || { title: '', desc: '', image: '' },
                    blocks[2] || { title: '', desc: '', image: '' },
                  ]
            );
            setEditAsesoriaBlocks(
              Array.isArray(ncfg.asesoria_blocks)
                ? (ncfg.asesoria_blocks as { eyebrow: string; title: string; description: string; image: string; bulletsText: string }[])
                : []
            );
            if (typeof ncfg.nuestros_subheading === 'string') {
              setEditNuestrosSubheading(ncfg.nuestros_subheading);
            }
            setEditNuestrosCards(
              Array.isArray(ncfg.nuestros_cards)
                ? (ncfg.nuestros_cards as { title: string; description: string; image: string; detailsText: string }[])
                : []
            );
            setEditCtaBanners(
              Array.isArray(ncfg.cta_banners)
                ? (ncfg.cta_banners as { eyebrow: string; quote: string; buttonText: string; buttonHref: string; image: string }[])
                : []
            );
            setEditWorkProcessEnabled(Boolean(ncfg.work_process_enabled));
            if (typeof ncfg.work_process_eyebrow === 'string') {
              setEditWorkProcessEyebrow(
                ncfg.work_process_eyebrow
                  .replace(/\bCONSULTORIA\b/g, 'CONSULTORÍA')
                  .replace(/\bConsultoria\b/g, 'Consultoría')
              );
            }
            if (typeof ncfg.work_process_heading === 'string') {
              setEditWorkProcessHeading(ncfg.work_process_heading);
            }
            if (Array.isArray(ncfg.work_steps) && ncfg.work_steps.length > 0) {
              setEditWorkSteps(ncfg.work_steps as { title: string; subtitle: string; image: string }[]);
            }
            setEditContactModuleEnabled(Boolean(ncfg.contact_module_enabled));
          }
        }
        if (subModule === 'topbar') {
          const entry = rows.find((s: { key?: string }) => s.key === 'topbar_config');
          const tcfg = entry?.value as
            | {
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
            | undefined;
          if (tcfg) {
            setTbVisible(tcfg.visible !== false);
            if (tcfg.phone !== undefined) setTbPhone(tcfg.phone);
            if (tcfg.email !== undefined) setTbEmail(tcfg.email);
            if (tcfg.schedule !== undefined) setTbSchedule(tcfg.schedule);
            if (tcfg.address !== undefined) setTbAddress(tcfg.address);
            if (tcfg.badgeText !== undefined) setTbBadgeText(tcfg.badgeText);
            if (tcfg.instagramUrl !== undefined) setTbInstagram(tcfg.instagramUrl);
            if (tcfg.facebookUrl !== undefined) setTbFacebook(tcfg.facebookUrl);
            if (tcfg.linkedinUrl !== undefined) setTbLinkedin(tcfg.linkedinUrl);
          }
        }
        if (subModule === 'footer') {
          const entry = rows.find((s: { key?: string }) => s.key === 'footer_config');
          const fcfg = entry?.value as
            | {
                logoUrl?: string;
                brandText?: string;
                description?: string;
                certificationText?: string;
                phone?: string;
                email?: string;
                address?: string;
                servicesTitle?: string;
                contactTitle?: string;
                serviceLinks?: { label: string; href: string; visible?: boolean }[];
                quickLinks?: { label: string; href: string; visible?: boolean }[];
              }
            | undefined;
          if (fcfg) {
            if (fcfg.logoUrl) setFooterLogoUrl(fcfg.logoUrl);
            if (fcfg.brandText) setFooterBrandText(fcfg.brandText);
            if (fcfg.description !== undefined) setFooterDescription(fcfg.description);
            if (fcfg.certificationText !== undefined) setFooterCertText(fcfg.certificationText);
            if (fcfg.phone !== undefined) setFooterPhone(fcfg.phone);
            if (fcfg.email !== undefined) setFooterEmail(fcfg.email);
            if (fcfg.address !== undefined) setFooterAddress(fcfg.address);
            if (fcfg.servicesTitle !== undefined) setFooterServicesTitle(fcfg.servicesTitle);
            if (fcfg.contactTitle !== undefined) setFooterContactTitle(fcfg.contactTitle);
            if (Array.isArray(fcfg.serviceLinks)) {
              setFooterServiceLinks(
                fcfg.serviceLinks.map((l) => ({
                  label: l.label,
                  href: l.href,
                  visible: l.visible !== false,
                }))
              );
            }
            if (Array.isArray(fcfg.quickLinks)) {
              setFooterQuickLinks(
                fcfg.quickLinks.map((l) => ({
                  label: l.label,
                  href: l.href,
                  visible: l.visible !== false,
                }))
              );
            }
          }
        }
      }

      if (subModule === 'products') {
        const catRes = await fetch('/api/categories?includeInactive=true&limit=100', {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        const catJson = await catRes.json();
        if (catRes.ok && catJson.success && Array.isArray(catJson.data)) {
          setCategoriesList(catJson.data);
        }
      }

      if (subModule === 'quotations') {
        const cRes = await fetch('/api/customers?limit=100', {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        const cJson = await cRes.json();
        if (cRes.ok && cJson.success && Array.isArray(cJson.data)) {
          setCustomersList(cJson.data);
          if (!quoteCustomerId && cJson.data.length > 0) {
            setQuoteCustomerId(String(cJson.data[0].id));
          }
        }
      }
    } catch {
      setFeedback('Error de conexión con el servidor.');
    } finally {
      setLoading(false);
    }
  }, [accessToken, buildUrl, subModule, quoteCustomerId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSyncCatalog = async () => {
    if (!accessToken) return;
    setSyncing(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/sync-catalog', {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setFeedback(
          `Catálogo sincronizado en Supabase: ${json.data.synced.categories} categorías, ${json.data.synced.services} servicios, ${json.data.synced.products} productos.`
        );
        loadData();
      } else {
        setFeedback(json.error || 'No se pudo sincronizar el catálogo.');
      }
    } catch {
      setFeedback('Error al sincronizar catálogo.');
    } finally {
      setSyncing(false);
    }
  };

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0 || !accessToken) return;
    setUploading(true);
    setFeedback(null);
    try {
      const folder =
        subModule === 'categories' ? 'categories' : subModule === 'services' ? 'services' : 'products';
      const uploadedUrls: string[] = [];
      for (const file of files) {
        const fd = new FormData();
        fd.append('file', file);
        fd.append('folder', folder);
        const res = await fetch('/api/storage/upload', {
          method: 'POST',
          headers: { Authorization: `Bearer ${accessToken}` },
          body: fd,
        });
        const json = await res.json();
        if (res.ok && json.success && json.data?.publicUrl) {
          uploadedUrls.push(String(json.data.publicUrl));
        } else {
          setFeedback(json.error || `No se pudo cargar ${file.name}.`);
        }
      }
      if (uploadedUrls.length > 0) {
        setUploadedUrl(uploadedUrls[0]);
        if (subModule === 'products') {
          setProdImages((prev) => [...prev, ...uploadedUrls]);
        }
        setFeedback(
          uploadedUrls.length > 1
            ? `${uploadedUrls.length} imágenes cargadas en Supabase Storage.`
            : 'Imagen cargada en Supabase Storage.'
        );
      }
    } catch {
      setFeedback('Error subiendo la imagen.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const parsePastedSpecLines = (text: string): { label: string; value: string; isHeader?: boolean }[] => {
    return text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        if (line.startsWith('## ')) {
          return { label: line.replace(/^##\s+/, '').trim(), value: '', isHeader: true };
        }
        if (line.includes('\t')) {
          const parts = line.split('\t');
          return { label: parts[0].trim(), value: parts.slice(1).join(' ').trim() };
        }
        if (line.includes(':')) {
          const idx = line.indexOf(':');
          return { label: line.slice(0, idx).trim(), value: line.slice(idx + 1).trim() };
        }
        const multiSpace = line.match(/^(.+?)\s{2,}(.+)$/);
        if (multiSpace) {
          return { label: multiSpace[1].trim(), value: multiSpace[2].trim() };
        }
        return { label: line, value: '' };
      });
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken) {
      setFeedback('Sesión expirada. Por favor inicie sesión nuevamente.');
      return;
    }
    setFeedback(null);
    setSavingCreate(true);

    const slugify = (val: string) =>
      val
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

    let url = '';
    let payload: Record<string, unknown> = {};

    if (subModule === 'products') {
      url = '/api/products';
      const selectedCat = categoriesList.find((c) => String(c.id) === f3);
      const rawSlug = (f2 ? slugify(f2) : slugify(f1)).slice(0, 180).replace(/-+$/, '') || 'producto-soga';
      const cleanSummary = prodSummary.trim();
      const cleanSpecRows = prodSpecRows
        .map((r) => ({
          label: r.label.trim(),
          value: r.value.trim(),
          ...(r.isHeader ? { isHeader: true } : {}),
        }))
        .filter((r) => r.label || r.value);
      const fallbackSpecs = prodSpecs
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      const serializedSpecs =
        cleanSpecRows.length > 0
          ? cleanSpecRows.map((r) =>
              r.isHeader
                ? `## ${r.label}`
                : r.value
                ? `${r.label}: ${r.value}`
                : r.label
            )
          : fallbackSpecs;
      const cleanHighlightRows = prodHighlightRows
        .map((r) => ({
          label: r.label.trim(),
          value: r.value.trim(),
          ...(r.isHeader ? { isHeader: true } : {}),
        }))
        .filter((r) => r.label || r.value);
      const fallbackHighlights = prodHighlights
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      const serializedHighlights =
        cleanHighlightRows.length > 0
          ? cleanHighlightRows.map((r) =>
              r.isHeader
                ? `## ${r.label}`
                : r.value
                ? `${r.label}: ${r.value}`
                : r.label
            )
          : fallbackHighlights;
      const numericPrice = Number(String(f5).replace(/[^0-9]/g, '')) || 0;
      const cleanProdImages = prodImages.map((u) => u.trim()).filter(Boolean);
      const catSlugForFallback = String(selectedCat?.slug || '').toLowerCase();
      const catDefaultImage =
        catSlugForFallback.includes('panel')
          ? '/images/panel-solar-bifacial-720w.png'
          : catSlugForFallback.includes('kit')
          ? '/images/kit-solar-1kw/kit-1kw-1.png'
          : catSlugForFallback.includes('lampara')
          ? '/images/lampara-solar-1.jpg'
          : catSlugForFallback.includes('reciclaje') || catSlugForFallback.includes('ecologica')
          ? '/images/reciclaje-prod-1.jpg'
          : catSlugForFallback.includes('estiba')
          ? '/images/estibas-antiderrame-banner.png'
          : catSlugForFallback.includes('barrera')
          ? '/images/barreras-contencion-banner.png'
          : catSlugForFallback.includes('geomembrana')
          ? '/images/geomembranas-banner.png'
          : '/images/logo.jpg';
      const primaryCreateImage = cleanProdImages[0] || uploadedUrl || catDefaultImage;

      payload = {
        title: f1.trim().slice(0, 290),
        slug: rawSlug,
        category: selectedCat ? String(selectedCat.name) : f3 || 'Lámparas Solares',
        category_id: selectedCat ? String(selectedCat.id) : null,
        sku: f4.trim() || null,
        short_desc: (cleanSummary || `${f1.trim() || 'Producto'} — SOGA`).slice(0, 4900),
        full_desc: (cleanSummary || `${f1.trim() || 'Producto'} — Catálogo oficial Tienda SOGA`).slice(0, 19000),
        image_url: primaryCreateImage,
        ficha_tecnica_url: prodDatasheetUrl.trim() || null,
        base_price: numericPrice,
        stock: 10,
        metadata: {
          images: cleanProdImages.length > 0 ? cleanProdImages : [primaryCreateImage],
          highlights: serializedHighlights,
          highlights_rows: cleanHighlightRows,
          specs: serializedSpecs,
          specs_rows: cleanSpecRows,
          datasheet_url: prodDatasheetUrl.trim(),
          components: prodComponents.split('\n').map((s) => s.trim()).filter(Boolean),
          warranty: prodWarranty.trim(),
        },
      };
    } else if (subModule === 'categories') {
      url = '/api/categories';
      payload = {
        name: f1,
        slug: f2 ? slugify(f2) : slugify(f1),
        description: f3,
        image_url: uploadedUrl,
      };
    } else if (subModule === 'services') {
      url = '/api/services';
      payload = {
        title: f1,
        slug: f2 ? slugify(f2) : slugify(f1),
        category: f3 || 'Gestión Ambiental',
        short_desc: f4 || f1,
        full_desc: `${f1} — Servicio especializado Tienda SOGA`,
        image_url: uploadedUrl,
        base_price: Number(f5) || 0,
      };
    } else if (subModule === 'customers') {
      url = '/api/customers';
      payload = {
        full_name: f1,
        email: f2,
        phone: f3,
        document_number: f4,
        company_name: f5 || null,
      };
    } else if (subModule === 'quotations') {
      url = '/api/quotations';
      payload = {
        customer_id: quoteCustomerId,
        notes: quoteNotes || null,
        items: [
          {
            description: quoteItemDesc,
            quantity: Number(quoteItemQty) || 1,
            unit_price: Number(quoteItemPrice) || 0,
          },
        ],
      };
    } else {
      return;
    }

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setFeedback(json.error || 'No se pudo guardar el registro.');
      } else {
        setF1('');
        setF2('');
        setF3('');
        setF4('');
        setF5('');
        setProdSummary('');
        setProdHighlights('');
        setProdHighlightRows([
          { label: '', value: '' },
          { label: '', value: '' },
          { label: '', value: '' },
        ]);
        setProdSpecs('');
        setProdSpecRows([
          { label: '', value: '' },
          { label: '', value: '' },
          { label: '', value: '' },
        ]);
        setProdDatasheetUrl('');
        setProdImages([]);
        setUploadedUrl('');
        setProdComponents('');
        setProdWarranty('');
        setQuoteItemDesc('');
        setQuoteNotes('');
        setFeedback(
          subModule === 'products'
            ? '✅ Producto creado y guardado correctamente en Supabase.'
            : '✅ Registro guardado en Supabase.'
        );
        loadData();
      }
    } catch {
      setFeedback('Error de conexión al enviar datos.');
    } finally {
      setSavingCreate(false);
    }
  };

  const openEdit = (item: Record<string, unknown>) => {
    setEditingItem(item);
    setEditTitle(String(item.title || item.name || item.full_name || item.key || ''));
    setEditSlug(String(item.slug || ''));
    setEditDesc(String(item.description || item.short_desc || ''));
    setEditSku(String(item.sku || ''));
    setEditCategoryId(String(item.category_id || ''));
    setEditSortOrder(String(item.sort_order ?? '0'));
    setEditImageUrl(String(item.image_url || ''));
    setEditBanners(item.image_url ? [String(item.image_url)] : []);
    setEditFeatured(Boolean(item.is_featured));
    const meta = (item.metadata || {}) as {
      images?: string[];
      highlights?: string[];
      highlights_rows?: { label?: string; value?: string; isHeader?: boolean }[];
      specs?: string[];
      specs_rows?: { label?: string; value?: string; isHeader?: boolean }[];
      datasheet_url?: string;
      components?: string[];
      warranty?: string;
    };
    const relImages = Array.isArray(item.product_images)
      ? [...(item.product_images as { url?: string; sort_order?: number }[])]
          .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
          .map((img) => String(img.url || '').trim())
          .filter(Boolean)
      : [];
    const combinedImages = Array.from(
      new Set(
        [
          ...(Array.isArray(meta.images) ? meta.images.map((u) => String(u || '').trim()) : []),
          ...relImages,
          String(item.image_url || '').trim(),
        ].filter(Boolean)
      )
    );
    setEditProdImages(combinedImages);
    setEditHighlights(Array.isArray(meta.highlights) ? meta.highlights.join('\n') : '');
    if (Array.isArray(meta.highlights_rows) && meta.highlights_rows.length > 0) {
      setEditHighlightRows(
        meta.highlights_rows.map((r) => ({
          label: String(r.label || ''),
          value: String(r.value || ''),
          ...(r.isHeader ? { isHeader: true } : {}),
        }))
      );
    } else if (Array.isArray(meta.highlights) && meta.highlights.length > 0) {
      setEditHighlightRows(parsePastedSpecLines(meta.highlights.join('\n')));
    } else {
      setEditHighlightRows([{ label: '', value: '' }]);
    }
    setEditSpecs(Array.isArray(meta.specs) ? meta.specs.join('\n') : '');
    if (Array.isArray(meta.specs_rows) && meta.specs_rows.length > 0) {
      setEditSpecRows(
        meta.specs_rows.map((r) => ({
          label: String(r.label || ''),
          value: String(r.value || ''),
          ...(r.isHeader ? { isHeader: true } : {}),
        }))
      );
    } else if (Array.isArray(meta.specs) && meta.specs.length > 0) {
      setEditSpecRows(parsePastedSpecLines(meta.specs.join('\n')));
    } else {
      setEditSpecRows([{ label: '', value: '' }]);
    }
    setEditDatasheetUrl(String(meta.datasheet_url || item.ficha_tecnica_url || ''));
    setEditComponents(Array.isArray(meta.components) ? meta.components.join('\n') : '');
    setEditWarranty(String(meta.warranty || ''));
    setEditPrice(String(item.base_price ?? '0'));
    setEditStock(String(item.stock ?? '0'));
    setEditActive(item.is_active !== false);
    setEditValueJson(item.value ? JSON.stringify(item.value, null, 2) : '');
    const emptyBlocks = [
      { title: '', desc: '', image: '' },
      { title: '', desc: '', image: '' },
      { title: '', desc: '', image: '' },
    ];
    setEditBlocks(emptyBlocks);
    setEditAsesoriaBlocks([]);
    setEditNuestrosSubheading('Servicios de Asesoría a nuestros clientes');
    setEditNuestrosCards([]);
    setEditCtaBanners([]);
    setEditWorkProcessEnabled(false);
    setEditWorkProcessEyebrow('CONSULTORÍA');
    setEditWorkProcessHeading('Nuestro proceso de trabajo en 4 pasos claros y efectivos');
    setEditWorkSteps([
      { title: 'Habla con experto', subtitle: 'Te asesoramos con nuestros expertos', image: '' },
      { title: 'Propuesta de diseño', subtitle: 'Diseñamos soluciones a la medida de tus necesidades.', image: '' },
      { title: 'Resultados confiables', subtitle: 'Un método simple para resultados confiables', image: '' },
      { title: 'Eficiencia y cumplimiento', subtitle: 'Eficiencia y cumplimiento', image: '' },
    ]);
    setEditContactModuleEnabled(false);
    if ((subModule === 'services' || subModule === 'categories') && accessToken && item.slug) {
      const catRouteMap: Record<string, string> = {
        'lamparas-solares': 'lamparas-solares-alumbrado-publico',
        'kit-solar': 'kit-solar',
        'paneles-solares': 'energia-solar-paneles-kits',
        'linea-ecologica': 'linea-ecologica-insumos-biodegradables',
        'linea-contencion-ambiental': 'contencion',
        'gabinetes-de-seguridad': 'gabinetes-seguridad',
        'absorbente-para-derrames': 'absorbentes-para-derrames',
        'reciclaje': 'reciclaje-bioingenieria',
        'puntos-ecologicos': 'canecas-inoxidables',
      };
      fetch('/api/settings', { headers: { Authorization: `Bearer ${accessToken}` } })
        .then((r) => r.json())
        .then((j) => {
          const rawSlug = String(item.slug);
          const cbEntry = Array.isArray(j?.data)
            ? j.data.find((s: { key?: string }) => s.key === 'category_banners')
            : null;
          const savedCb = cbEntry?.value?.[rawSlug] || cbEntry?.value?.[catRouteMap[rawSlug]];
          if (Array.isArray(savedCb)) {
            setEditBanners(savedCb.filter((u: unknown) => typeof u === 'string' && u.trim()));
          } else if (typeof savedCb === 'string' && savedCb.trim()) {
            setEditBanners([savedCb.trim()]);
          }

          const entry = Array.isArray(j?.data)
            ? j.data.find((s: { key?: string }) => s.key === 'service_blocks')
            : null;
          const saved = entry?.value?.[rawSlug] || entry?.value?.[catRouteMap[rawSlug]];
          if (Array.isArray(saved)) {
            setEditBlocks(
              [0, 1, 2].map((i) => ({
                title: String(saved[i]?.title || ''),
                desc: String(saved[i]?.desc || ''),
                image: String(saved[i]?.image || ''),
              }))
            );
          }

          const asesoriaEntry = Array.isArray(j?.data)
            ? j.data.find((s: { key?: string }) => s.key === 'service_asesoria_blocks')
            : null;
          const savedAsesoria =
            asesoriaEntry?.value?.[rawSlug] || asesoriaEntry?.value?.[catRouteMap[rawSlug]];
          if (Array.isArray(savedAsesoria)) {
            setEditAsesoriaBlocks(
              savedAsesoria.map((b: { eyebrow?: string; title?: string; description?: string; image?: string; bullets?: string[] }) => ({
                eyebrow: String(b.eyebrow || 'ASESORÍA TIENDA SOGA')
                  .replace(/\bASESORIA\b/g, 'ASESORÍA')
                  .replace(/\bAsesoria\b/g, 'Asesoría'),
                title: String(b.title || ''),
                description: String(b.description || ''),
                image: String(b.image || ''),
                bulletsText: Array.isArray(b.bullets) ? b.bullets.join('\n') : '',
              }))
            );
          }

          const bMetaEntry = Array.isArray(j?.data)
            ? j.data.find((s: { key?: string }) => s.key === 'service_banner_meta')
            : null;
          const bMeta = (bMetaEntry?.value?.[rawSlug] || bMetaEntry?.value?.[catRouteMap[rawSlug]]) as
            | { ctaText?: string; ctaHref?: string; phone?: string }
            | undefined;
          setEditBannerCtaText(bMeta?.ctaText ?? 'Solicitar Asesoría y Cotización');
          setEditBannerCtaHref(bMeta?.ctaHref ?? '#contact');
          setEditBannerPhone(bMeta?.phone ?? '316 5321122');
          const gabEntry = Array.isArray(j?.data)
            ? j.data.find((s: { key?: string }) => s.key === 'gabinetes_carousel')
            : null;
          const gabVal = gabEntry?.value as { heading?: string; bgTheme?: 'light' | 'dark'; cards?: { title: string; subtitle: string; imageSrc: string }[] } | undefined;
          setEditGabHeading(gabVal?.heading || 'Marcación Reflectiva');
          setEditGabBg(gabVal?.bgTheme === 'dark' ? 'dark' : 'light');
          setEditGabCards(Array.isArray(gabVal?.cards) ? gabVal.cards : []);
          const ceEntry = Array.isArray(j?.data)
            ? j.data.find((s: { key?: string }) => s.key === 'service_casos_exito')
            : null;
          const savedCe = (ceEntry?.value?.[rawSlug] || ceEntry?.value?.[catRouteMap[rawSlug]]) as
            | { enabled?: boolean; eyebrow?: string; heading?: string; cards?: { title: string; tag: string; image: string }[] }
            | undefined;
          setEditCasosEnabled(Boolean(savedCe?.enabled));
          setEditCasosEyebrow(savedCe?.eyebrow || 'CASOS DE ÉXITO');
          setEditCasosHeading(
            savedCe?.heading || 'Disfrute de nuestros increíbles proyectos recientemente finalizados'
          );
          setEditCasosCards(Array.isArray(savedCe?.cards) ? savedCe.cards : []);
          const boEntry = Array.isArray(j?.data)
            ? j.data.find((s: { key?: string }) => s.key === 'service_block_order')
            : null;
          const savedBo = (boEntry?.value?.[rawSlug] || boEntry?.value?.[catRouteMap[rawSlug]]) as
            | ('asesoria' | 'nuestros' | 'casos' | 'cta' | 'work_process')[]
            | undefined;
          const defaultBo: ('asesoria' | 'nuestros' | 'casos' | 'cta' | 'work_process')[] = [
            'asesoria',
            'nuestros',
            'casos',
            'cta',
            'work_process',
          ];
          if (Array.isArray(savedBo) && savedBo.length > 0) {
            const validBo = savedBo.filter((k) => defaultBo.includes(k));
            const missingBo = defaultBo.filter((k) => !validBo.includes(k));
            setEditBlockOrder([...validBo, ...missingBo]);
          } else {
            setEditBlockOrder(defaultBo);
          }
          const nsEntry = Array.isArray(j?.data)
            ? j.data.find((s: { key?: string }) => s.key === 'service_nuestros_servicios')
            : null;
          const savedNs = nsEntry?.value?.[rawSlug] || nsEntry?.value?.[catRouteMap[rawSlug]];
          if (savedNs && Array.isArray(savedNs.cards)) {
            setEditNuestrosSubheading(
              String(savedNs.subheading || 'Servicios de Asesoría a nuestros clientes')
            );
            setEditNuestrosBg(savedNs.bgTheme === 'dark' ? 'dark' : 'light');
            setEditNuestrosRows(typeof savedNs.rows === 'number' ? savedNs.rows : 2);
            setEditNuestrosFontSize(
              savedNs.fontSize === 'sm' || savedNs.fontSize === 'lg' || savedNs.fontSize === 'xl'
                ? savedNs.fontSize
                : 'md'
            );
            setEditNuestrosCards(
              savedNs.cards.map(
                (c: { title?: string; description?: string; image?: string; details?: string[] }) => ({
                  title: String(c.title || ''),
                  description: String(c.description || ''),
                  image: String(c.image || ''),
                  detailsText: Array.isArray(c.details) ? c.details.join('\n') : '',
                })
              )
            );
          }

          const ctaEntry = Array.isArray(j?.data)
            ? j.data.find((s: { key?: string }) => s.key === 'service_cta_banners')
            : null;
          const savedCta = ctaEntry?.value?.[rawSlug] || ctaEntry?.value?.[catRouteMap[rawSlug]];
          if (Array.isArray(savedCta)) {
            setEditCtaBanners(
              savedCta.map(
                (b: {
                  eyebrow?: string;
                  quote?: string;
                  buttonText?: string;
                  buttonHref?: string;
                  image?: string;
                }) => ({
                  eyebrow: String(b.eyebrow || ''),
                  quote: String(b.quote || ''),
                  buttonText: String(b.buttonText || 'Contáctenos'),
                  buttonHref: String(b.buttonHref || '/contacto'),
                  image: String(b.image || ''),
                })
              )
            );
          }

          const wpEntry = Array.isArray(j?.data)
            ? j.data.find((s: { key?: string }) => s.key === 'service_work_process')
            : null;
          const savedWp = wpEntry?.value?.[rawSlug] || wpEntry?.value?.[catRouteMap[rawSlug]];
          if (savedWp) {
            setEditWorkProcessEnabled(Boolean(savedWp.enabled));
            if (savedWp.eyebrow) {
              setEditWorkProcessEyebrow(
                String(savedWp.eyebrow)
                  .replace(/\bCONSULTORIA\b/g, 'CONSULTORÍA')
                  .replace(/\bConsultoria\b/g, 'Consultoría')
              );
            }
            if (savedWp.heading) setEditWorkProcessHeading(String(savedWp.heading));
            if (Array.isArray(savedWp.steps)) {
              setEditWorkSteps(
                [0, 1, 2, 3].map((i) => ({
                  title: String(savedWp.steps[i]?.title || ''),
                  subtitle: String(savedWp.steps[i]?.subtitle || ''),
                  image: String(savedWp.steps[i]?.image || ''),
                }))
              );
            }
          }

          const cmEntry = Array.isArray(j?.data)
            ? j.data.find((s: { key?: string }) => s.key === 'service_contact_module')
            : null;
          const savedCm = cmEntry?.value?.[rawSlug] || cmEntry?.value?.[catRouteMap[rawSlug]];
          if (savedCm) {
            setEditContactModuleEnabled(Boolean(savedCm.enabled));
          }
        })
        .catch(() => {});
    }
  };

  const handleSaveEdit = async () => {
    if (!accessToken || !editingItem) return;
    setFeedback(null);
    let url = '';
    let body: Record<string, unknown> = {};

    if (subModule === 'products') {
      url = `/api/products/${editingItem.id}`;
      const matchedCat = categoriesList.find((c) => String(c.id) === editCategoryId);
      const cleanEditSpecRows = editSpecRows
        .map((r) => ({
          label: r.label.trim(),
          value: r.value.trim(),
          ...(r.isHeader ? { isHeader: true } : {}),
        }))
        .filter((r) => r.label || r.value);
      const serializedEditSpecs = cleanEditSpecRows.map((r) =>
        r.isHeader
          ? `## ${r.label}`
          : r.value
          ? `${r.label}: ${r.value}`
          : r.label
      );
      const cleanEditHighlightRows = editHighlightRows
        .map((r) => ({
          label: r.label.trim(),
          value: r.value.trim(),
          ...(r.isHeader ? { isHeader: true } : {}),
        }))
        .filter((r) => r.label || r.value);
      const serializedEditHighlights = cleanEditHighlightRows.map((r) =>
        r.isHeader
          ? `## ${r.label}`
          : r.value
          ? `${r.label}: ${r.value}`
          : r.label
      );
      const numericEditPrice = Number(String(editPrice).replace(/[^0-9]/g, '')) || 0;
      const cleanEditImages = editProdImages.map((u) => u.trim()).filter(Boolean);
      const primaryEditImage = cleanEditImages[0] || editImageUrl || '/images/logo.jpg';
      body = {
        title: editTitle.trim().slice(0, 290),
        ...(editSlug ? { slug: editSlug.trim() } : {}),
        sku: editSku.trim() || null,
        ...(editCategoryId
          ? {
              category_id: editCategoryId,
              category: matchedCat ? String(matchedCat.name) : String(editingItem.category || 'General'),
            }
          : {}),
        image_url: primaryEditImage,
        ...(editDesc ? { short_desc: editDesc.slice(0, 4900), full_desc: editDesc.slice(0, 19000) } : {}),
        ficha_tecnica_url: editDatasheetUrl.trim() || null,
        base_price: numericEditPrice,
        stock: Number(editStock) || 0,
        is_featured: editFeatured,
        is_active: editActive,
        metadata: {
          images: cleanEditImages.length > 0 ? cleanEditImages : [primaryEditImage],
          highlights: serializedEditHighlights,
          highlights_rows: cleanEditHighlightRows,
          specs: serializedEditSpecs,
          specs_rows: cleanEditSpecRows,
          datasheet_url: editDatasheetUrl.trim(),
          components: editComponents.split('\n').map((s) => s.trim()).filter(Boolean),
          warranty: editWarranty.trim(),
        },
      };
    } else if (subModule === 'categories') {
      url = `/api/categories/${editingItem.id}`;
      const primaryImg = editBanners.find((b) => b.trim()) || editImageUrl || null;
      body = {
        name: editTitle,
        ...(editSlug ? { slug: editSlug } : {}),
        description: editDesc,
        sort_order: Number(editSortOrder) || 0,
        image_url: primaryImg,
        is_active: editActive,
      };
    } else if (subModule === 'services') {
      url = `/api/services/${editingItem.id}`;
      const primaryImg = editBanners.find((b) => b.trim()) || editImageUrl;
      body = {
        title: editTitle,
        ...(editSlug ? { slug: editSlug } : {}),
        ...(editDesc ? { short_desc: editDesc } : {}),
        ...(primaryImg ? { image_url: primaryImg } : {}),
        base_price: Number(editPrice) || 0,
        is_active: editActive,
      };
    } else if (subModule === 'customers') {
      url = `/api/customers/${editingItem.id}`;
      body = { full_name: editTitle, is_active: editActive };
    } else if (subModule === 'settings') {
      url = '/api/settings';
      try {
        body = { key: String(editingItem.key), value: JSON.parse(editValueJson) };
      } catch {
        setFeedback('JSON inválido en configuración.');
        return;
      }
    } else {
      return;
    }

    const res = await fetch(url, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(body),
    });
    const json = await res.json();
    if (res.ok && json.success) {
      // Sync category/service banner images into public site_settings.category_banners
      const cleanBanners = editBanners.map((b) => b.trim()).filter(Boolean);
      if (subModule === 'categories' || subModule === 'services') {
        const slugToRouteSlug: Record<string, string> = {
          'lamparas-solares': 'lamparas-solares-alumbrado-publico',
          'kit-solar': 'kit-solar',
          'paneles-solares': 'energia-solar-paneles-kits',
          'linea-ecologica': 'linea-ecologica-insumos-biodegradables',
          'linea-contencion-ambiental': 'contencion',
          'gabinetes-de-seguridad': 'gabinetes-seguridad',
          'absorbente-para-derrames': 'absorbentes-para-derrames',
          'reciclaje': 'reciclaje-bioingenieria',
          'puntos-ecologicos': 'canecas-inoxidables',
        };
        try {
          const sRes = await fetch('/api/settings', {
            headers: { Authorization: `Bearer ${accessToken}` },
          });
          const sJson = await sRes.json();
          const currentMap: Record<string, string> =
            (Array.isArray(sJson?.data)
              ? sJson.data.find((s: { key?: string }) => s.key === 'category_banners')?.value
              : null) || {};
          const slugKey = editSlug || String(editingItem.slug || '');
          const nextMap: Record<string, unknown> = { ...currentMap };
          if (slugKey) {
            if (cleanBanners.length > 0) {
              nextMap[slugKey] = cleanBanners;
            } else {
              delete nextMap[slugKey];
            }
          }
          if (slugKey && slugToRouteSlug[slugKey]) {
            if (cleanBanners.length > 0) {
              nextMap[slugToRouteSlug[slugKey]] = cleanBanners;
            } else {
              delete nextMap[slugToRouteSlug[slugKey]];
            }
          }
          const bmCurrent =
            (Array.isArray(sJson?.data)
              ? sJson.data.find((s: { key?: string }) => s.key === 'service_banner_meta')?.value
              : null) || {};
          const bmVal = {
            ctaText: editBannerCtaText.trim(),
            ctaHref: editBannerCtaHref.trim() || '#contact',
            phone: editBannerPhone.trim(),
          };
          await fetch('/api/settings', {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify({
              key: 'service_banner_meta',
              value: {
                ...bmCurrent,
                ...(slugKey ? { [slugKey]: bmVal } : {}),
                ...(slugKey && slugToRouteSlug[slugKey] ? { [slugToRouteSlug[slugKey]]: bmVal } : {}),
              },
              description: 'Botones del banner por servicio/categoría',
              is_public: true,
            }),
          });
          await fetch('/api/settings', {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${accessToken}`,
            },
            body: JSON.stringify({
              key: 'category_banners',
              value: nextMap,
              description: 'Banners principales personalizados por categoría/ruta',
              is_public: true,
            }),
          });
        } catch {
          // Non-blocking
        }
      }
      if (subModule === 'services' || subModule === 'categories') {
        const slugToRouteSlug: Record<string, string> = {
          'lamparas-solares': 'lamparas-solares-alumbrado-publico',
          'kit-solar': 'kit-solar',
          'paneles-solares': 'energia-solar-paneles-kits',
          'linea-ecologica': 'linea-ecologica-insumos-biodegradables',
          'linea-contencion-ambiental': 'contencion',
          'gabinetes-de-seguridad': 'gabinetes-seguridad',
          'absorbente-para-derrames': 'absorbentes-para-derrames',
          'reciclaje': 'reciclaje-bioingenieria',
          'puntos-ecologicos': 'canecas-inoxidables',
        };
        try {
          const sRes = await fetch('/api/settings', {
            headers: { Authorization: `Bearer ${accessToken}` },
          });
          const sJson = await sRes.json();
          const currentBlocks: Record<string, unknown> =
            (Array.isArray(sJson?.data)
              ? sJson.data.find((s: { key?: string }) => s.key === 'service_blocks')?.value
              : null) || {};
          const slugKey = editSlug || String(editingItem.slug || '');
          if (slugKey) {
            await fetch('/api/settings', {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
              },
              body: JSON.stringify({
                key: 'service_blocks',
                value: {
                  ...currentBlocks,
                  [slugKey]: editBlocks,
                  ...(slugToRouteSlug[slugKey] ? { [slugToRouteSlug[slugKey]]: editBlocks } : {}),
                },
                description: '3 bloques editables por servicio/categoría',
                is_public: true,
              }),
            });
          }
        } catch {
          // Non-blocking
        }
      }
      if (subModule === 'services' || subModule === 'categories') {
        try {
          const sRes = await fetch('/api/settings', {
            headers: { Authorization: `Bearer ${accessToken}` },
          });
          const sJson = await sRes.json();
          const currentAsesoria: Record<string, unknown> =
            (Array.isArray(sJson?.data)
              ? sJson.data.find((s: { key?: string }) => s.key === 'service_asesoria_blocks')?.value
              : null) || {};
          const slugKey = editSlug || String(editingItem.slug || '');
          const formatted = editAsesoriaBlocks
            .filter((b) => b.title.trim())
            .map((b) => ({
              eyebrow: b.eyebrow.trim() || 'ASESORÍA TIENDA SOGA',
              title: b.title.trim(),
              description: b.description.trim(),
              image: b.image.trim() || '/images/pgirs-ingeniero-planta.png',
              bullets: b.bulletsText
                .split('\n')
                .map((line) => line.trim())
                .filter(Boolean),
            }));
          if (slugKey) {
            const catRouteMap: Record<string, string> = {
              'lamparas-solares': 'lamparas-solares-alumbrado-publico',
              'kit-solar': 'kit-solar',
              'paneles-solares': 'energia-solar-paneles-kits',
              'linea-ecologica': 'linea-ecologica-insumos-biodegradables',
              'linea-contencion-ambiental': 'contencion',
              'gabinetes-de-seguridad': 'gabinetes-seguridad',
              'absorbente-para-derrames': 'absorbentes-para-derrames',
              'reciclaje': 'reciclaje-bioingenieria',
              'puntos-ecologicos': 'canecas-inoxidables',
            };
            await fetch('/api/settings', {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
              },
              body: JSON.stringify({
                key: 'service_asesoria_blocks',
                value: {
                  ...currentAsesoria,
                  [slugKey]: formatted,
                  ...(catRouteMap[slugKey] ? { [catRouteMap[slugKey]]: formatted } : {}),
                },
                description: 'Bloques narrativos Asesoría TIENDA SOGA (múltiples por servicio/categoría)',
                is_public: true,
              }),
            });

            const nsCurrent: Record<string, unknown> =
              (Array.isArray(sJson?.data)
                ? sJson.data.find((s: { key?: string }) => s.key === 'service_nuestros_servicios')?.value
                : null) || {};
            const nsCardsFormatted = editNuestrosCards
              .filter((c) => c.title.trim())
              .map((c) => ({
                title: c.title.trim(),
                description: c.description.trim(),
                image: c.image.trim() || '/images/asesoria-service-1.png',
                details: c.detailsText
                  .split('\n')
                  .map((l) => l.trim())
                  .filter(Boolean),
              }));
            const nsValue = {
              heading: 'Nuestros servicios',
              subheading: editNuestrosSubheading.trim() || 'Servicios de Asesoría a nuestros clientes',
              bgTheme: editNuestrosBg,
              rows: editNuestrosRows,
              fontSize: editNuestrosFontSize,
              cards: nsCardsFormatted,
            };
            await fetch('/api/settings', {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
              },
              body: JSON.stringify({
                key: 'service_nuestros_servicios',
                value: {
                  ...nsCurrent,
                  [slugKey]: nsValue,
                  ...(catRouteMap[slugKey] ? { [catRouteMap[slugKey]]: nsValue } : {}),
                },
                description: 'Tarjetas Nuestros Servicios por servicio/categoría',
                is_public: true,
              }),
            });

            const ctaCurrent: Record<string, unknown> =
              (Array.isArray(sJson?.data)
                ? sJson.data.find((s: { key?: string }) => s.key === 'service_cta_banners')?.value
                : null) || {};
            const ctaFormatted = editCtaBanners
              .filter((b) => b.quote.trim())
              .map((b) => ({
                eyebrow: b.eyebrow.trim() || undefined,
                quote: b.quote.trim(),
                buttonText: b.buttonText.trim() || 'Contáctenos',
                buttonHref: b.buttonHref.trim() || '/contacto',
                image: b.image.trim() || '/images/gabinetes-presentation-hd.png',
              }));
            await fetch('/api/settings', {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
              },
              body: JSON.stringify({
                key: 'service_cta_banners',
                value: {
                  ...ctaCurrent,
                  [slugKey]: ctaFormatted,
                  ...(catRouteMap[slugKey] ? { [catRouteMap[slugKey]]: ctaFormatted } : {}),
                },
                description: 'Banners CTA (Cita + Contáctenos) por servicio/categoría',
                is_public: true,
              }),
            });

            const wpCurrent: Record<string, unknown> =
              (Array.isArray(sJson?.data)
                ? sJson.data.find((s: { key?: string }) => s.key === 'service_work_process')?.value
                : null) || {};
            const wpValue = {
              enabled: editWorkProcessEnabled,
              eyebrow: editWorkProcessEyebrow.trim() || 'CONSULTORÍA',
              heading:
                editWorkProcessHeading.trim() ||
                'Nuestro proceso de trabajo en 4 pasos claros y efectivos',
              steps: editWorkSteps.map((st) => ({
                title: st.title.trim(),
                subtitle: st.subtitle.trim(),
                image: st.image.trim(),
              })),
            };
            await fetch('/api/settings', {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
              },
              body: JSON.stringify({
                key: 'service_work_process',
                value: {
                  ...wpCurrent,
                  [slugKey]: wpValue,
                  ...(catRouteMap[slugKey] ? { [catRouteMap[slugKey]]: wpValue } : {}),
                },
                description: 'Bloque Consultoría 4 pasos por servicio/categoría',
                is_public: true,
              }),
            });

            const cmCurrent: Record<string, unknown> =
              (Array.isArray(sJson?.data)
                ? sJson.data.find((s: { key?: string }) => s.key === 'service_contact_module')?.value
                : null) || {};
            const cmValue = { enabled: editContactModuleEnabled };
            await fetch('/api/settings', {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
              },
              body: JSON.stringify({
                key: 'service_contact_module',
                value: {
                  ...cmCurrent,
                  [slugKey]: cmValue,
                  ...(catRouteMap[slugKey] ? { [catRouteMap[slugKey]]: cmValue } : {}),
                },
                description: 'Módulo Asesoría especializada (Contacto) por servicio/categoría',
                is_public: true,
              }),
            });

            const boCurrent =
              (Array.isArray(sJson?.data)
                ? sJson.data.find((s: { key?: string }) => s.key === 'service_block_order')?.value
                : null) || {};
            await fetch('/api/settings', {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
              },
              body: JSON.stringify({
                key: 'service_block_order',
                value: {
                  ...boCurrent,
                  [slugKey]: editBlockOrder,
                  ...(catRouteMap[slugKey] ? { [catRouteMap[slugKey]]: editBlockOrder } : {}),
                },
                description: 'Orden personalizado de bloques por servicio/categoría',
                is_public: true,
              }),
            });

            if (subModule === 'services' || subModule === 'categories') {
              await fetch('/api/settings', {
                method: 'PATCH',
                headers: {
                  'Content-Type': 'application/json',
                  Authorization: `Bearer ${accessToken}`,
                },
                body: JSON.stringify({
                  key: 'gabinetes_carousel',
                  value: {
                    heading: editGabHeading.trim() || 'Marcación Reflectiva',
                    bgTheme: editGabBg,
                    cards: editGabCards.filter((c) => c.title.trim() || c.imageSrc.trim()),
                  },
                  description: 'Carrusel Marcación Reflectiva en Gabinetes de Seguridad',
                  is_public: true,
                }),
              });

              const ceCurrent =
                (Array.isArray(sJson?.data)
                  ? sJson.data.find((s: { key?: string }) => s.key === 'service_casos_exito')?.value
                  : null) || {};
              const ceVal = {
                enabled: editCasosEnabled,
                eyebrow: editCasosEyebrow.trim() || 'CASOS DE ÉXITO',
                heading:
                  editCasosHeading.trim() ||
                  'Disfrute de nuestros increíbles proyectos recientemente finalizados',
                cards: editCasosCards.filter((c) => c.title.trim() || c.image.trim()),
              };
              await fetch('/api/settings', {
                method: 'PATCH',
                headers: {
                  'Content-Type': 'application/json',
                  Authorization: `Bearer ${accessToken}`,
                },
                body: JSON.stringify({
                  key: 'service_casos_exito',
                  value: {
                    ...ceCurrent,
                    [slugKey]: ceVal,
                    ...(catRouteMap[slugKey] ? { [catRouteMap[slugKey]]: ceVal } : {}),
                  },
                  description: 'Módulo Casos de Éxito por servicio/categoría',
                  is_public: true,
                }),
              });
            }
          }
        } catch {
          // Non-blocking
        }
      }
      setEditingItem(null);
      setFeedback('Actualizado en Supabase.');
      loadData();
    } else {
      setFeedback(json.error || 'Error al actualizar.');
    }
  };

  const handleToggleItemActive = async (
    module: 'services' | 'categories' | 'products',
    item: Record<string, unknown>
  ) => {
    if (!accessToken || typeof item.id !== 'string') return;
    const nextActive = item.is_active === false;
    const res = await fetch(`/api/${module}/${item.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ is_active: nextActive }),
    });
    const json = await res.json();
    if (res.ok && json.success) {
      setFeedback(nextActive ? 'Registro activado.' : 'Registro desactivado.');
      loadData();
    } else {
      setFeedback(json.error || 'No se pudo cambiar el estado.');
    }
  };

  const handleDuplicateItem = async (
    module: 'services' | 'categories' | 'products',
    item: Record<string, unknown>
  ) => {
    if (!accessToken) return;
    const baseSlug = String(item.slug || module);
    const uniqueSuffix = Date.now().toString().slice(-5);
    let payload: Record<string, unknown> = {};

    if (module === 'services') {
      payload = {
        slug: `${baseSlug}-copia-${uniqueSuffix}`,
        title: `${String(item.title || 'Servicio')} (Copia)`,
        category: String(item.category || 'Gestión Ambiental'),
        short_desc: String(item.short_desc || item.title || 'Servicio Tienda SOGA'),
        full_desc: String(item.full_desc || item.short_desc || 'Servicio Tienda SOGA'),
        icon_name: String(item.icon_name || 'ShieldCheck'),
        image_url: String(item.image_url || '/images/hero-bg.jpg'),
        base_price: Number(item.base_price || 0),
        duration: item.duration ? String(item.duration) : null,
        is_active: true,
      };
    } else if (module === 'categories') {
      payload = {
        slug: `${baseSlug}-copia-${uniqueSuffix}`,
        name: `${String(item.name || 'Categoría')} (Copia)`,
        description: String(item.description || ''),
        image_url: item.image_url ? String(item.image_url) : null,
        sort_order: Number(item.sort_order || 0),
        is_active: true,
      };
    } else {
      payload = {
        slug: `${baseSlug}-copia-${uniqueSuffix}`,
        title: `${String(item.title || 'Producto')} (Copia)`,
        category: String(item.category || 'Lámparas Solares'),
        category_id: item.category_id ? String(item.category_id) : null,
        sku: item.sku ? `${String(item.sku)}-${uniqueSuffix}` : undefined,
        badge: item.badge ? String(item.badge) : null,
        short_desc: String(item.short_desc || item.title || 'Producto Tienda SOGA'),
        full_desc: String(item.full_desc || item.short_desc || 'Producto Tienda SOGA'),
        image_url: String(item.image_url || '/images/lampara-solar-1.jpg'),
        base_price: Number(item.base_price || 0),
        stock: Number(item.stock || 0),
        is_featured: Boolean(item.is_featured),
        is_active: true,
      };
    }

    const res = await fetch(`/api/${module}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (res.ok && json.success) {
      setFeedback('Registro duplicado correctamente.');
      loadData();
    } else {
      setFeedback(json.error || 'No se pudo duplicar el registro.');
    }
  };

  const handleDropReorder = async (
    module: 'services' | 'categories',
    fromIndex: number,
    toIndex: number
  ) => {
    if (!accessToken || fromIndex === toIndex || fromIndex < 0 || toIndex < 0) return;
    const reordered = [...items];
    const [moved] = reordered.splice(fromIndex, 1);
    reordered.splice(toIndex, 0, moved);
    setItems(reordered);
    setDraggedIndex(null);

    await Promise.all(
      reordered.map((it, idx) =>
        typeof it.id === 'string'
          ? fetch(`/api/${module}/${it.id}`, {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
              },
              body: JSON.stringify({ sort_order: idx + 1 }),
            })
          : Promise.resolve()
      )
    );
    setFeedback('Orden guardado en Supabase.');
  };

  const handleMoveItem = async (
    module: 'services' | 'categories',
    index: number,
    direction: 'up' | 'down'
  ) => {
    if (!accessToken || items.length === 0) return;
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= items.length) return;

    const reordered = [...items];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, moved);
    setItems(reordered);

    await Promise.all([
      fetch(`/api/${module}/${reordered[index].id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ sort_order: index + 1 }),
      }),
      fetch(`/api/${module}/${reordered[targetIndex].id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ sort_order: targetIndex + 1 }),
      }),
    ]);
    setFeedback('Orden actualizado en Supabase.');
  };

  const handleDeleteItem = async (
    module: 'products' | 'categories' | 'services',
    id: string
  ) => {
    if (!accessToken) return;
    const res = await fetch(`/api/${module}/${id}?hard=true`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    const json = await res.json();
    if (res.ok && json.success) {
      setFeedback('Registro eliminado.');
      loadData();
    } else {
      setFeedback(json.error || 'No se pudo eliminar.');
    }
  };

  const handleStatusChange = async (endpoint: string, status: string) => {
    if (!accessToken) return;
    const res = await fetch(endpoint, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ status }),
    });
    const json = await res.json();
    if (res.ok && json.success) {
      setFeedback('Estado actualizado.');
      loadData();
    } else {
      setFeedback(json.error || 'No se pudo actualizar estado.');
    }
  };

  const handleUpdateUser = async (userId: string, payload: Record<string, unknown>) => {
    if (!accessToken) return;
    const res = await fetch('/api/auth/users', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ userId, ...payload }),
    });
    const json = await res.json();
    if (res.ok && json.success) {
      setFeedback('Permisos de usuario actualizados.');
      loadData();
    } else {
      setFeedback(json.error || 'No se pudo actualizar usuario.');
    }
  };

  const subTabs: { id: SubModule; label: string; icon: React.ReactNode }[] = [
    { id: 'products', label: 'Productos', icon: <Package className="w-4 h-4" /> },
    { id: 'categories', label: 'Categorías', icon: <FolderTree className="w-4 h-4" /> },
    { id: 'services', label: 'Servicios', icon: <Wrench className="w-4 h-4" /> },
    { id: 'customers', label: 'Clientes', icon: <Users className="w-4 h-4" /> },
    { id: 'quotations', label: 'Cotizaciones', icon: <FileSpreadsheet className="w-4 h-4" /> },
    { id: 'messages', label: 'Mensajes', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'settings', label: 'Configuración', icon: <Settings className="w-4 h-4" /> },
    { id: 'header', label: 'Encabezado', icon: <LayoutTemplate className="w-4 h-4" /> },
    { id: 'footer', label: 'Footer y Contacto', icon: <PanelBottom className="w-4 h-4" /> },
    { id: 'topbar', label: 'SOGA TopBar', icon: <LayoutTemplate className="w-4 h-4" /> },
    { id: 'contactenos', label: 'Contáctenos', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'nosotros', label: 'Nosotros', icon: <Users className="w-4 h-4" /> },
    { id: 'users', label: 'Usuarios', icon: <Shield className="w-4 h-4" /> },
    { id: 'logs', label: 'Auditoría', icon: <Activity className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {subTabs.map((t) => (
            <button
              key={t.id}
              onClick={() => {
                setSubModule(t.id);
                setSearchQuery('');
              }}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all ${
                subModule === t.id
                  ? 'bg-brand-forest text-white border-brand-forest'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-brand-forest'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleSyncCatalog} disabled={syncing} className="gap-1.5 bg-white">
            <Database className="w-3.5 h-3.5" />
            <span>{syncing ? 'Sincronizando...' : 'Sincronizar Catálogo Base'}</span>
          </Button>
          <Button variant="outline" size="sm" onClick={loadData} disabled={loading} className="gap-1.5 bg-white">
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Recargar</span>
          </Button>
        </div>
      </div>

      {feedback && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-medium">
          {feedback}
        </div>
      )}

      {(subModule === 'products' || subModule === 'customers') && (
        <div className="flex items-center gap-2 bg-white p-3 rounded-xl border border-gray-200">
          <Search className="w-4 h-4 text-gray-400" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              subModule === 'products'
                ? 'Buscar producto por nombre, SKU o descripción...'
                : 'Buscar cliente por nombre, empresa, correo o NIT...'
            }
            className="flex-1 text-xs outline-none"
          />
        </div>
      )}

      {(subModule === 'products' ||
        subModule === 'categories' ||
        subModule === 'services' ||
        subModule === 'customers') && (
        <Card className="p-5 bg-white border border-gray-200">
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-6 gap-3 items-end">
            <div>
              <label className="text-[11px] font-bold text-gray-600 block mb-1">
                {subModule === 'customers' ? 'Nombre completo *' : 'Nombre / Título *'}
              </label>
              <input
                required
                value={f1}
                onChange={(e) => setF1(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs"
                placeholder={subModule === 'customers' ? 'Juan Pérez' : 'Ej: Lámpara ESL-96'}
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-600 block mb-1">
                {subModule === 'customers' ? 'Correo *' : 'Slug URL'}
              </label>
              <input
                required={subModule === 'customers'}
                value={f2}
                onChange={(e) => setF2(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs"
                placeholder={subModule === 'customers' ? 'correo@empresa.com' : 'lampara-esl-96'}
              />
              {(subModule === 'categories' || subModule === 'services') && (
                <p className="text-[10px] text-emerald-700 font-medium mt-1 truncate">
                  URL completa: https://tiendasoga1.vercel.app/{subModule === 'categories' ? 'productos' : 'servicios'}/{(f2 || f1).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || '...'}
                </p>
              )}
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-600 block mb-1">
                {subModule === 'customers'
                  ? 'Teléfono'
                  : subModule === 'products'
                  ? 'Categoría *'
                  : 'Categoría / Desc'}
              </label>
              {subModule === 'products' ? (
                <select
                  required
                  value={f3}
                  onChange={(e) => setF3(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs bg-white"
                >
                  <option value="">Seleccione categoría...</option>
                  {categoriesList.map((c) => (
                    <option key={String(c.id)} value={String(c.id)}>
                      {String(c.name)}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  value={f3}
                  onChange={(e) => setF3(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs"
                  placeholder={subModule === 'customers' ? '+57 300...' : 'Lámparas Solares'}
                />
              )}
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-600 block mb-1">
                {subModule === 'customers'
                  ? 'NIT / Documento'
                  : subModule === 'products'
                  ? 'SKU'
                  : 'Descripción corta'}
              </label>
              <input
                value={f4}
                onChange={(e) => setF4(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs"
                placeholder={subModule === 'products' ? 'SOGA-ESL96' : ''}
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-600 block mb-1">
                {subModule === 'customers' ? 'Empresa' : 'Precio Base (COP)'}
              </label>
              <input
                value={f5}
                onChange={(e) => setF5(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs"
                placeholder={subModule === 'customers' ? 'Opcional' : '0'}
              />
            </div>
            <div className="flex gap-2">
              {subModule !== 'customers' && (
                <label className="cursor-pointer px-3 py-2 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-1">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploading ? '...' : subModule === 'products' ? 'Fotos' : 'Foto'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple={subModule === 'products'}
                    className="hidden"
                    onChange={handleUploadImage}
                  />
                </label>
              )}
              <Button type="submit" size="sm" disabled={savingCreate} className="gap-1 flex-1">
                <Plus className="w-3.5 h-3.5" />
                <span>{savingCreate ? 'Guardando...' : 'Registrar'}</span>
              </Button>
            </div>
            {subModule === 'products' && (
              <div className="md:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-gray-100">
                {/* Galería de Fotos e Imágenes del Producto */}
                <div className="md:col-span-2 bg-gray-50/70 rounded-xl border border-gray-200 p-3.5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <label className="text-xs font-extrabold text-gray-800 block">
                        Fotos e Imágenes del Producto ({prodImages.length} cargadas)
                      </label>
                      <p className="text-[10px] text-gray-500">
                        Puede subir varias fotos a la vez. La primera imagen será la foto principal del producto.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setProdImages((prev) => [...prev, ''])}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-gray-300 text-gray-700 text-[10px] font-bold hover:bg-gray-100"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Agregar por URL</span>
                      </button>
                      <label className="cursor-pointer inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-bold hover:bg-emerald-700">
                        <Upload className="w-3 h-3" />
                        <span>{uploading ? 'Subiendo...' : 'Subir Fotos (Varias)'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          className="hidden"
                          onChange={handleUploadImage}
                        />
                      </label>
                    </div>
                  </div>

                  {prodImages.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-1">
                      {prodImages.map((imgUrl, idx) => (
                        <div
                          key={idx}
                          className="bg-white rounded-xl border border-gray-200 p-2 flex items-center gap-2.5 shadow-sm"
                        >
                          <div className="w-14 h-14 rounded-lg bg-gray-50 border border-gray-100 overflow-hidden shrink-0 flex items-center justify-center">
                            {imgUrl ? (
                              <img src={imgUrl} alt={`Foto ${idx + 1}`} className="w-full h-full object-contain" />
                            ) : (
                              <span className="text-[10px] text-gray-400">Sin URL</span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="flex items-center justify-between gap-1">
                              {idx === 0 ? (
                                <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-extrabold uppercase">
                                  Principal
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setProdImages((prev) => {
                                      const next = [...prev];
                                      const [picked] = next.splice(idx, 1);
                                      return [picked, ...next];
                                    })
                                  }
                                  className="text-[10px] font-bold text-emerald-700 hover:underline"
                                >
                                  Hacer principal
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() =>
                                  setProdImages((prev) => prev.filter((_, i) => i !== idx))
                                }
                                className="text-red-500 hover:text-red-700 text-xs font-bold px-1"
                                title="Eliminar foto"
                              >
                                ✕
                              </button>
                            </div>
                            <input
                              value={imgUrl}
                              onChange={(e) => {
                                const val = e.target.value;
                                setProdImages((prev) => prev.map((u, i) => (i === idx ? val : u)));
                              }}
                              className="w-full px-2 py-1 rounded border border-gray-200 text-[10px] text-gray-600"
                              placeholder="https://... o /images/..."
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[11px] text-gray-500 italic">
                      Aún no se han agregado fotos adicionales. Haga clic en &quot;Subir Fotos (Varias)&quot; para cargar una o más imágenes.
                    </p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="text-[11px] font-bold text-gray-600 block mb-1">
                    Resumen del producto
                  </label>
                  <textarea
                    rows={3}
                    value={prodSummary}
                    onChange={(e) => setProdSummary(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs"
                    placeholder="Resumen descriptivo del producto..."
                  />
                </div>

                {/* Características Destacadas en 2 Columnas */}
                <div className="md:col-span-2 bg-gray-50/70 rounded-xl border border-gray-200 p-3.5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <label className="text-xs font-extrabold text-gray-800 block">
                        Características destacadas (Tabla en 2 Columnas)
                      </label>
                      <p className="text-[10px] text-gray-500">
                        Columna izquierda: Característica / Beneficio · Columna derecha: Detalle / Valor (puede pegar varias filas desde Excel o documento)
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setProdHighlightRows((prev) => [...prev, { label: '', value: '', isHeader: true }])
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-gray-300 text-gray-700 text-[10px] font-bold hover:bg-gray-100"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Subtítulo de sección</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setProdHighlightRows((prev) => [...prev, { label: '', value: '' }])
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-bold hover:bg-emerald-700"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Agregar fila</span>
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-gray-200 overflow-hidden bg-white">
                    <div className="grid grid-cols-12 bg-[#e8edf3] border-b border-gray-200 text-[11px] font-extrabold text-gray-700">
                      <div className="col-span-5 px-3 py-2 border-r border-gray-200">
                        Característica
                      </div>
                      <div className="col-span-6 px-3 py-2">
                        Detalle / Valor
                      </div>
                      <div className="col-span-1 px-2 py-2 text-center">Acción</div>
                    </div>
                    {prodHighlightRows.map((row, idx) =>
                      row.isHeader ? (
                        <div
                          key={idx}
                          className="grid grid-cols-12 items-center bg-white border-b border-gray-200 last:border-b-0"
                        >
                          <div className="col-span-11 px-3 py-2">
                            <input
                              value={row.label}
                              onChange={(e) => {
                                const val = e.target.value;
                                setProdHighlightRows((prev) =>
                                  prev.map((r, i) => (i === idx ? { ...r, label: val } : r))
                                );
                              }}
                              className="w-full px-2.5 py-1.5 rounded border border-emerald-200 bg-emerald-50/40 text-xs font-extrabold text-gray-800"
                              placeholder="Título de grupo (ej: Rendimiento y Durabilidad)"
                            />
                          </div>
                          <div className="col-span-1 flex justify-center">
                            <button
                              type="button"
                              onClick={() =>
                                setProdHighlightRows((prev) =>
                                  prev.length > 1 ? prev.filter((_, i) => i !== idx) : [{ label: '', value: '' }]
                                )
                              }
                              className="text-red-500 hover:text-red-700 text-xs font-bold px-2 py-1"
                              title="Eliminar fila"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div
                          key={idx}
                          className="grid grid-cols-12 items-center border-b border-gray-200 last:border-b-0"
                        >
                          <div className="col-span-5 bg-[#eff2f6] p-2 border-r border-gray-200">
                            <input
                              value={row.label}
                              onPaste={(e) => {
                                const text = e.clipboardData.getData('text');
                                if (text.includes('\n') || text.includes('\t')) {
                                  const parsedRows = parsePastedSpecLines(text);
                                  if (parsedRows.length > 0) {
                                    e.preventDefault();
                                    setProdHighlightRows((prev) => [
                                      ...prev.slice(0, idx),
                                      ...parsedRows,
                                      ...prev.slice(idx + 1),
                                    ]);
                                  }
                                }
                              }}
                              onChange={(e) => {
                                const val = e.target.value;
                                setProdHighlightRows((prev) =>
                                  prev.map((r, i) => (i === idx ? { ...r, label: val } : r))
                                );
                              }}
                              className="w-full px-2.5 py-1.5 rounded border border-gray-200 bg-white text-xs font-bold text-gray-800"
                              placeholder="Ej: Eficiencia energética"
                            />
                          </div>
                          <div className="col-span-6 bg-white p-2">
                            <input
                              value={row.value}
                              onChange={(e) => {
                                const val = e.target.value;
                                setProdHighlightRows((prev) =>
                                  prev.map((r, i) => (i === idx ? { ...r, value: val } : r))
                                );
                              }}
                              className="w-full px-2.5 py-1.5 rounded border border-gray-200 bg-white text-xs text-gray-700"
                              placeholder="Ej: Hasta 23.2% con ganancia bifacial"
                            />
                          </div>
                          <div className="col-span-1 bg-white flex justify-center">
                            <button
                              type="button"
                              onClick={() =>
                                setProdHighlightRows((prev) =>
                                  prev.length > 1 ? prev.filter((_, i) => i !== idx) : [{ label: '', value: '' }]
                                )
                              }
                              className="text-red-500 hover:text-red-700 text-xs font-bold px-2 py-1"
                              title="Eliminar fila"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Especificaciones Técnicas en 2 Columnas */}
                <div className="md:col-span-2 bg-gray-50/70 rounded-xl border border-gray-200 p-3.5 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <label className="text-xs font-extrabold text-gray-800 block">
                        Especificaciones Técnicas (Tabla en 2 Columnas)
                      </label>
                      <p className="text-[10px] text-gray-500">
                        Columna izquierda: Característica / Parámetro · Columna derecha: Detalle (puede pegar varias filas desde Excel o ficha técnica)
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setProdSpecRows((prev) => [...prev, { label: '', value: '', isHeader: true }])
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-gray-300 text-gray-700 text-[10px] font-bold hover:bg-gray-100"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Subtítulo de sección</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setProdSpecRows((prev) => [...prev, { label: '', value: '' }])
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-bold hover:bg-emerald-700"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Agregar fila</span>
                      </button>
                      <label className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold hover:bg-emerald-100">
                        <Upload className="w-3 h-3" />
                        <span>{prodDatasheetUrl ? 'Ficha PDF cargada' : 'Subir Ficha Técnica'}</span>
                        <input
                          type="file"
                          accept=".pdf,application/pdf,image/*"
                          className="hidden"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file || !accessToken) return;
                            setUploading(true);
                            try {
                              const fd = new FormData();
                              fd.append('file', file);
                              fd.append('folder', 'products');
                              const res = await fetch('/api/storage/upload', {
                                method: 'POST',
                                headers: { Authorization: `Bearer ${accessToken}` },
                                body: fd,
                              });
                              const data = await res.json();
                              const url = data?.data?.publicUrl || data?.url;
                              if (res.ok && url) {
                                setProdDatasheetUrl(url);
                                setFeedback('Ficha técnica cargada en Supabase Storage.');
                              } else {
                                setFeedback(data?.error || 'No se pudo subir la ficha técnica.');
                              }
                            } catch {
                              setFeedback('Error subiendo ficha técnica.');
                            } finally {
                              setUploading(false);
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="rounded-xl border border-gray-200 overflow-hidden bg-white">
                    <div className="grid grid-cols-12 bg-[#e8edf3] border-b border-gray-200 text-[11px] font-extrabold text-gray-700">
                      <div className="col-span-5 px-3 py-2 border-r border-gray-200">
                        Característica / Parámetro
                      </div>
                      <div className="col-span-6 px-3 py-2">
                        Detalle / Especificación
                      </div>
                      <div className="col-span-1 px-2 py-2 text-center">Acción</div>
                    </div>
                    {prodSpecRows.map((row, idx) =>
                      row.isHeader ? (
                        <div
                          key={idx}
                          className="grid grid-cols-12 items-center bg-white border-b border-gray-200 last:border-b-0"
                        >
                          <div className="col-span-11 px-3 py-2">
                            <input
                              value={row.label}
                              onChange={(e) => {
                                const val = e.target.value;
                                setProdSpecRows((prev) =>
                                  prev.map((r, i) => (i === idx ? { ...r, label: val } : r))
                                );
                              }}
                              className="w-full px-2.5 py-1.5 rounded border border-emerald-200 bg-emerald-50/40 text-xs font-extrabold text-gray-800"
                              placeholder="Título de grupo (ej: Características Eléctricas / Características Físicas)"
                            />
                          </div>
                          <div className="col-span-1 flex justify-center">
                            <button
                              type="button"
                              onClick={() =>
                                setProdSpecRows((prev) =>
                                  prev.length > 1 ? prev.filter((_, i) => i !== idx) : [{ label: '', value: '' }]
                                )
                              }
                              className="text-red-500 hover:text-red-700 text-xs font-bold px-2 py-1"
                              title="Eliminar fila"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div
                          key={idx}
                          className="grid grid-cols-12 items-center border-b border-gray-200 last:border-b-0"
                        >
                          <div className="col-span-5 bg-[#eff2f6] p-2 border-r border-gray-200">
                            <input
                              value={row.label}
                              onPaste={(e) => {
                                const text = e.clipboardData.getData('text');
                                if (text.includes('\n') || text.includes('\t')) {
                                  const parsedRows = parsePastedSpecLines(text);
                                  if (parsedRows.length > 0) {
                                    e.preventDefault();
                                    setProdSpecRows((prev) => [
                                      ...prev.slice(0, idx),
                                      ...parsedRows,
                                      ...prev.slice(idx + 1),
                                    ]);
                                  }
                                }
                              }}
                              onChange={(e) => {
                                const val = e.target.value;
                                setProdSpecRows((prev) =>
                                  prev.map((r, i) => (i === idx ? { ...r, label: val } : r))
                                );
                              }}
                              className="w-full px-2.5 py-1.5 rounded border border-gray-200 bg-white text-xs font-bold text-gray-800"
                              placeholder="Ej: Celdas solares"
                            />
                          </div>
                          <div className="col-span-6 bg-white p-2">
                            <input
                              value={row.value}
                              onChange={(e) => {
                                const val = e.target.value;
                                setProdSpecRows((prev) =>
                                  prev.map((r, i) => (i === idx ? { ...r, value: val } : r))
                                );
                              }}
                              className="w-full px-2.5 py-1.5 rounded border border-gray-200 bg-white text-xs text-gray-700"
                              placeholder="Ej: Monocristalinas N-type i-TOPCon"
                            />
                          </div>
                          <div className="col-span-1 bg-white flex justify-center">
                            <button
                              type="button"
                              onClick={() =>
                                setProdSpecRows((prev) =>
                                  prev.length > 1 ? prev.filter((_, i) => i !== idx) : [{ label: '', value: '' }]
                                )
                              }
                              className="text-red-500 hover:text-red-700 text-xs font-bold px-2 py-1"
                              title="Eliminar fila"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                  {prodDatasheetUrl && (
                    <p className="text-[10px] text-emerald-700 font-semibold truncate">
                      Ficha Técnica cargada: {prodDatasheetUrl}
                    </p>
                  )}
                </div>

                <div>
                  <label className="text-[11px] font-bold text-gray-600 block mb-1">
                    Componentes Incluidos (uno por línea)
                  </label>
                  <textarea
                    rows={2}
                    value={prodComponents}
                    onChange={(e) => setProdComponents(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs"
                    placeholder="Ej: Panel solar integrado, soporte, control remoto"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-gray-600 block mb-1">
                    Garantía y Normativa
                  </label>
                  <input
                    value={prodWarranty}
                    onChange={(e) => setProdWarranty(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs"
                    placeholder="Ej: 2 años de garantía · Certificación RETIE / IP66"
                  />
                </div>
                <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-100">
                  <div className="text-xs font-semibold text-emerald-800">
                    {feedback && <span>{feedback}</span>}
                  </div>
                  <Button type="submit" size="sm" disabled={savingCreate} className="gap-1.5 px-6">
                    <Plus className="w-3.5 h-3.5" />
                    <span>{savingCreate ? 'Guardando...' : 'Guardar Producto'}</span>
                  </Button>
                </div>
              </div>
            )}
          </form>
        </Card>
      )}

      {subModule === 'quotations' && (
        <Card className="p-5 bg-white border border-gray-200">
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-6 gap-3 items-end">
            <div className="md:col-span-2">
              <label className="text-[11px] font-bold text-gray-600 block mb-1">Cliente *</label>
              <select
                required
                value={quoteCustomerId}
                onChange={(e) => setQuoteCustomerId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs bg-white"
              >
                <option value="">Seleccione un cliente...</option>
                {customersList.map((c) => (
                  <option key={String(c.id)} value={String(c.id)}>
                    {String(c.full_name)} ({String(c.email)})
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="text-[11px] font-bold text-gray-600 block mb-1">Ítem / Producto *</label>
              <input
                required
                value={quoteItemDesc}
                onChange={(e) => setQuoteItemDesc(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs"
                placeholder="Ej: Lámpara Solar ESL-96"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-600 block mb-1">Cant. / Precio Unit.</label>
              <div className="flex gap-1">
                <input
                  type="number"
                  min="1"
                  value={quoteItemQty}
                  onChange={(e) => setQuoteItemQty(e.target.value)}
                  className="w-16 px-2 py-2 rounded-lg border border-gray-200 text-xs"
                />
                <input
                  type="number"
                  min="0"
                  value={quoteItemPrice}
                  onChange={(e) => setQuoteItemPrice(e.target.value)}
                  className="w-full px-2 py-2 rounded-lg border border-gray-200 text-xs"
                  placeholder="COP"
                />
              </div>
            </div>
            <Button type="submit" size="sm" className="gap-1">
              <Plus className="w-3.5 h-3.5" />
              <span>Crear Cotización</span>
            </Button>
          </form>
        </Card>
      )}

      {subModule === 'header' ? (
        <Card className="p-6 bg-white border border-gray-200 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div>
              <h3 className="text-base font-extrabold text-brand-dark font-display">
                Módulo de Gestión del Encabezado
              </h3>
              <p className="text-xs text-gray-500">
                Modifica el logo, el texto de marca y arrastra con el mouse el orden del menú superior.
              </p>
            </div>
            <Button
              size="sm"
              onClick={async () => {
                if (!accessToken) return;
                setFeedback(null);
                const res = await fetch('/api/settings', {
                  method: 'PATCH',
                  headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${accessToken}`,
                  },
                  body: JSON.stringify({
                    key: 'header_config',
                    value: {
                      logoUrl: headerLogoUrl.trim() || '/images/logo.jpg',
                      brandText: headerBrandText.trim() || 'TIENDA SOGA',
                      navItems: headerNavItems,
                    },
                    description: 'Configuración dinámica del encabezado (logo y orden de menú)',
                    is_public: true,
                  }),
                });
                const json = await res.json();
                setFeedback(
                  res.ok && json.success
                    ? 'Encabezado guardado en Supabase. Recarga el sitio para ver los cambios.'
                    : json.error || 'No se pudo guardar el encabezado.'
                );
              }}
            >
              Guardar Encabezado
            </Button>
          </div>

          {/* Logo & Brand */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center bg-gray-50 p-4 rounded-xl border border-gray-200">
            <div className="space-y-2 text-xs">
              <label className="font-bold text-gray-700 block">Logo del Encabezado (URL o subir)</label>
              <div className="flex gap-2">
                <input
                  value={headerLogoUrl}
                  onChange={(e) => setHeaderLogoUrl(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg border border-gray-200 bg-white"
                />
                <label className="cursor-pointer px-3 py-2 rounded-lg border border-gray-200 bg-white font-semibold text-gray-700 hover:bg-gray-100 flex items-center gap-1 shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploading ? '...' : 'Subir Logo'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file || !accessToken) return;
                      setUploading(true);
                      try {
                        const fd = new FormData();
                        fd.append('file', file);
                        fd.append('folder', 'categories');
                        const r = await fetch('/api/storage/upload', {
                          method: 'POST',
                          headers: { Authorization: `Bearer ${accessToken}` },
                          body: fd,
                        });
                        const j = await r.json();
                        if (r.ok && j.success && j.data?.publicUrl) {
                          setHeaderLogoUrl(j.data.publicUrl);
                        }
                      } finally {
                        setUploading(false);
                      }
                    }}
                  />
                </label>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <label className="font-bold text-gray-700 block">Nombre de Marca</label>
              <div className="flex items-center gap-3">
                <input
                  value={headerBrandText}
                  onChange={(e) => setHeaderBrandText(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg border border-gray-200 bg-white"
                />
                <img
                  src={headerLogoUrl || '/images/logo.jpg'}
                  alt="Preview Logo"
                  className="w-10 h-10 object-contain rounded-lg border border-gray-200 bg-white p-1"
                />
              </div>
            </div>
          </div>

          {/* Draggable Nav Items */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-700">
                Orden del Menú (arrastra con el mouse desde ⋮⋮)
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setHeaderNavItems((prev) => [
                    ...prev,
                    { label: 'Nuevo Enlace', href: '/', visible: true },
                  ])
                }
                className="gap-1 text-[11px]"
              >
                <Plus className="w-3 h-3" />
                <span>Agregar Enlace</span>
              </Button>
            </div>
            <div className="divide-y divide-gray-100 border border-gray-200 rounded-xl overflow-hidden">
              {headerNavItems.map((nav, nIdx) => (
                <div
                  key={nIdx}
                  draggable
                  onDragStart={() => setHeaderDragIdx(nIdx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (headerDragIdx === null || headerDragIdx === nIdx) return;
                    const next = [...headerNavItems];
                    const [moved] = next.splice(headerDragIdx, 1);
                    next.splice(nIdx, 0, moved);
                    setHeaderNavItems(next);
                    setHeaderDragIdx(null);
                  }}
                  onDragEnd={() => setHeaderDragIdx(null)}
                  className={`p-3 flex flex-wrap items-center gap-2 text-xs bg-white ${
                    headerDragIdx === nIdx ? 'bg-emerald-50/70 opacity-70' : ''
                  }`}
                >
                  <div
                    className="p-1.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-500 cursor-grab active:cursor-grabbing"
                    title="Arrastra para ordenar"
                  >
                    <GripVertical className="w-4 h-4" />
                  </div>
                  <input
                    value={nav.label}
                    onChange={(e) => {
                      const next = [...headerNavItems];
                      next[nIdx] = { ...next[nIdx], label: e.target.value };
                      setHeaderNavItems(next);
                    }}
                    className="flex-1 min-w-[140px] px-2.5 py-1.5 rounded-lg border border-gray-200"
                    placeholder="Texto del menú"
                  />
                  <input
                    value={nav.href}
                    onChange={(e) => {
                      const next = [...headerNavItems];
                      next[nIdx] = { ...next[nIdx], href: e.target.value };
                      setHeaderNavItems(next);
                    }}
                    className="flex-1 min-w-[140px] px-2.5 py-1.5 rounded-lg border border-gray-200"
                    placeholder="Ruta (/contacto)"
                  />
                  <label className="flex items-center gap-1 font-semibold text-gray-700 px-2">
                    <input
                      type="checkbox"
                      checked={nav.visible}
                      onChange={(e) => {
                        const next = [...headerNavItems];
                        next[nIdx] = { ...next[nIdx], visible: e.target.checked };
                        setHeaderNavItems(next);
                      }}
                    />
                    <span>Visible</span>
                  </label>
                  {!nav.dropdownType && (
                    <button
                      type="button"
                      onClick={() =>
                        setHeaderNavItems((prev) => prev.filter((_, i) => i !== nIdx))
                      }
                      className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                      title="Eliminar enlace"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Card>
      ) : subModule === 'contactenos' ? (
        <Card className="p-6 bg-white border border-gray-200 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div>
              <h3 className="text-base font-extrabold text-brand-dark font-display">
                Módulo de Contáctenos (Canal Directo de Asesoría Técnica)
              </h3>
              <p className="text-xs text-gray-500">
                Edita o elimina cualquier texto de &quot;Canal Directo de Asesoría Técnica&quot; y &quot;Asesoría especializada con nuestros profesionales.&quot;
              </p>
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-1.5 text-xs font-bold text-gray-700">
                <input
                  type="checkbox"
                  checked={csVisible}
                  onChange={(e) => setCsVisible(e.target.checked)}
                />
                <span>Visible</span>
              </label>
              <Button
                size="sm"
                onClick={async () => {
                  if (!accessToken) return;
                  setFeedback(null);
                  const res = await fetch('/api/settings', {
                    method: 'PATCH',
                    headers: {
                      'Content-Type': 'application/json',
                      Authorization: `Bearer ${accessToken}`,
                    },
                    body: JSON.stringify({
                      key: 'contact_section_config',
                      value: {
                        visible: csVisible,
                        badgeText: csBadgeText.trim(),
                        title: csTitle.trim(),
                        subtitle: csSubtitle.trim(),
                        officeTitle: csOfficeTitle.trim(),
                        officeDesc: csOfficeDesc.trim(),
                        address: csAddress.trim(),
                        phoneMobile: csPhoneMobile.trim(),
                        phonePbx: csPhonePbx.trim(),
                      },
                      description: 'Configuración de sección Contáctenos / Canal Directo de Asesoría Técnica',
                      is_public: true,
                    }),
                  });
                  const json = await res.json();
                  setFeedback(
                    res.ok && json.success
                      ? 'Sección Contáctenos guardada en Supabase.'
                      : json.error || 'No se pudo guardar.'
                  );
                }}
              >
                Guardar Contáctenos
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-200 text-xs">
            {[
              { id: 'cs-badge', label: 'Etiqueta superior', value: csBadgeText, setter: setCsBadgeText },
              { id: 'cs-title', label: 'Título principal', value: csTitle, setter: setCsTitle },
              { id: 'cs-subtitle', label: 'Subtítulo', value: csSubtitle, setter: setCsSubtitle },
              { id: 'cs-office-title', label: 'Título Oficina', value: csOfficeTitle, setter: setCsOfficeTitle },
              { id: 'cs-office-desc', label: 'Descripción Oficina', value: csOfficeDesc, setter: setCsOfficeDesc },
              { id: 'cs-address', label: 'Dirección', value: csAddress, setter: setCsAddress },
              { id: 'cs-mobile', label: 'Móvil / WhatsApp', value: csPhoneMobile, setter: setCsPhoneMobile },
              { id: 'cs-pbx', label: 'PBX', value: csPhonePbx, setter: setCsPhonePbx },
            ].map((field) => (
              <div key={field.id} className="space-y-1.5">
                <label className="font-bold text-gray-700 block">{field.label}</label>
                <div className="flex items-center gap-1.5">
                  <input
                    id={field.id}
                    value={field.value}
                    onChange={(e) => field.setter(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-lg border border-gray-200 bg-white"
                    placeholder={`Sin ${field.label.toLowerCase()} (oculto)`}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById(field.id) as HTMLInputElement | null;
                      el?.focus();
                      el?.select();
                    }}
                    className="p-2 rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-100"
                    title={`Editar ${field.label}`}
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => field.setter('')}
                    className="p-2 rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50"
                    title={`Eliminar ${field.label}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ) : subModule === 'nosotros' ? (
        <Card className="p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
            <div>
              <h3 className="text-base font-bold text-gray-900">
                Módulo de Gestión: Nosotros (Banner y Bloques)
              </h3>
              <p className="text-xs text-gray-500">
                Configura el banner principal y los bloques de contenido para la sección Nosotros, igual que en Servicios.
              </p>
            </div>
            <Button
              size="sm"
              className="gap-1.5"
              onClick={async () => {
                if (!accessToken) return;
                setSyncing(true);
                setFeedback(null);
                try {
                  const cleanBanners = editBanners.map((b) => b.trim()).filter(Boolean);
                  const res = await fetch('/api/settings', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                      Authorization: `Bearer ${accessToken}`,
                    },
                    body: JSON.stringify({
                      key: 'nosotros_config',
                      is_public: true,
                      value: {
                        banner_url: cleanBanners[0] || '',
                        banners: cleanBanners,
                        blocks: editBlocks.filter((b) => b.title || b.desc || b.image),
                        asesoria_blocks: editAsesoriaBlocks,
                        nuestros_subheading: editNuestrosSubheading,
                        nuestros_cards: editNuestrosCards,
                        cta_banners: editCtaBanners,
                        work_process_enabled: editWorkProcessEnabled,
                        work_process_eyebrow: editWorkProcessEyebrow,
                        work_process_heading: editWorkProcessHeading,
                        work_steps: editWorkSteps,
                        contact_module_enabled: editContactModuleEnabled,
                      },
                    }),
                  });
                  if (!res.ok) throw new Error('Error al guardar Nosotros');
                  setFeedback('Configuración de Nosotros guardada en base de datos.');
                } catch (err) {
                  setFeedback(err instanceof Error ? err.message : 'Error');
                } finally {
                  setSyncing(false);
                }
              }}
              disabled={syncing}
            >
              {syncing ? 'Guardando...' : 'Guardar Nosotros'}
            </Button>
          </div>

          {/* Banners Principales */}
          <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-700">
                Banners Principales (URL o subir imagen)
              </label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="h-7 text-xs gap-1"
                onClick={() => setEditBanners((prev) => [...prev, ''])}
              >
                <Plus className="w-3.5 h-3.5" /> Añadir Banner
              </Button>
            </div>
            <div className="space-y-2">
              {editBanners.map((bUrl, idx) => (
                <div key={idx} className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-bold text-gray-500 w-6 text-center">
                    #{idx + 1}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      title="Subir posición"
                      disabled={idx === 0}
                      onClick={() => {
                        if (idx === 0) return;
                        setEditBanners((prev) => {
                          const next = [...prev];
                          [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                          return next;
                        });
                      }}
                      className="p-1.5 bg-white border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Bajar posición"
                      disabled={idx === editBanners.length - 1}
                      onClick={() => {
                        if (idx === editBanners.length - 1) return;
                        setEditBanners((prev) => {
                          const next = [...prev];
                          [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
                          return next;
                        });
                      }}
                      className="p-1.5 bg-white border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-100 disabled:opacity-40"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={bUrl}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEditBanners((prev) => prev.map((item, i) => (i === idx ? val : item)));
                    }}
                    placeholder="https://... o /images/..."
                    className="flex-1 min-w-[200px] px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs"
                  />
                  <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs font-medium hover:bg-gray-100">
                    <Upload className="w-3.5 h-3.5" /> Subir
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file || !accessToken) return;
                        const fd = new FormData();
                        fd.append('file', file);
                        fd.append('folder', 'nosotros');
                        const res = await fetch('/api/upload', {
                          method: 'POST',
                          headers: { Authorization: `Bearer ${accessToken}` },
                          body: fd,
                        });
                        const data = await res.json();
                        if (data?.url) {
                          setEditBanners((prev) =>
                            prev.map((item, i) => (i === idx ? data.url : item))
                          );
                        }
                      }}
                    />
                  </label>
                  <button
                    type="button"
                    title="Eliminar banner"
                    onClick={() => {
                      setEditBanners((prev) => {
                        const next = prev.filter((_, i) => i !== idx);
                        return next.length > 0 ? next : [''];
                      });
                    }}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg border border-red-200 bg-white"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Bloques Destacados */}
          <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-700">
                Bloques Destacados (3 Bloques)
              </label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="h-7 text-xs gap-1"
                onClick={() => setEditBlocks((prev) => [...prev, { title: '', desc: '', image: '' }])}
              >
                <Plus className="w-3.5 h-3.5" /> Agregar Bloque
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {editBlocks.map((blk, idx) => (
                <div key={idx} className="bg-white p-3 rounded-lg border border-gray-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-gray-500">Bloque #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => setEditBlocks((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-red-500 hover:text-red-700 p-1"
                      title="Eliminar bloque"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={blk.title}
                    onChange={(e) =>
                      setEditBlocks((prev) =>
                        prev.map((b, i) => (i === idx ? { ...b, title: e.target.value } : b))
                      )
                    }
                    placeholder="Título del bloque"
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                  />
                  <textarea
                    rows={2}
                    value={blk.desc}
                    onChange={(e) =>
                      setEditBlocks((prev) =>
                        prev.map((b, i) => (i === idx ? { ...b, desc: e.target.value } : b))
                      )
                    }
                    placeholder="Descripción"
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                  />
                  <input
                    type="text"
                    value={blk.image}
                    onChange={(e) =>
                      setEditBlocks((prev) =>
                        prev.map((b, i) => (i === idx ? { ...b, image: e.target.value } : b))
                      )
                    }
                    placeholder="URL imagen"
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Bloques Varios / Asesoría */}
          <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-700">
                Bloques Asesoría TIENDA SOGA (Múltiples)
              </label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="h-7 text-xs gap-1"
                onClick={() =>
                  setEditAsesoriaBlocks((prev) => [
                    ...prev,
                    { eyebrow: '', title: '', description: '', image: '', bulletsText: '' },
                  ])
                }
              >
                <Plus className="w-3.5 h-3.5" /> Agregar Bloque
              </Button>
            </div>
            <div className="space-y-3">
              {editAsesoriaBlocks.map((ab, idx) => (
                <div key={idx} className="bg-white p-3 rounded-lg border border-gray-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-gray-500">Bloque #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setEditAsesoriaBlocks((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="text-red-500 hover:text-red-700 p-1"
                      title="Eliminar bloque"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={ab.eyebrow}
                      onChange={(e) =>
                        setEditAsesoriaBlocks((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, eyebrow: e.target.value } : item
                          )
                        )
                      }
                      placeholder="Etiqueta superior"
                      className="px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                    />
                    <input
                      type="text"
                      value={ab.title}
                      onChange={(e) =>
                        setEditAsesoriaBlocks((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, title: e.target.value } : item
                          )
                        )
                      }
                      placeholder="Título"
                      className="px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={ab.description}
                    onChange={(e) =>
                      setEditAsesoriaBlocks((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, description: e.target.value } : item
                        )
                      )
                    }
                    placeholder="Descripción"
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={ab.image}
                      onChange={(e) =>
                        setEditAsesoriaBlocks((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, image: e.target.value } : item
                          )
                        )
                      }
                      placeholder="URL de imagen"
                      className="px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                    />
                    <input
                      type="text"
                      value={ab.bulletsText}
                      onChange={(e) =>
                        setEditAsesoriaBlocks((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, bulletsText: e.target.value } : item
                          )
                        )
                      }
                      placeholder="Viñetas separadas por |"
                      className="px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bloque NUESTROS SERVICIOS / TARJETAS */}
          <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-700">
                Bloque Nuestros Servicios (Múltiples Tarjetas)
              </label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="h-7 text-xs gap-1"
                onClick={() =>
                  setEditNuestrosCards((prev) => [
                    ...prev,
                    { title: '', description: '', image: '', detailsText: '' },
                  ])
                }
              >
                <Plus className="w-3.5 h-3.5" /> Agregar Tarjeta
              </Button>
            </div>
            <input
              type="text"
              value={editNuestrosSubheading}
              onChange={(e) => setEditNuestrosSubheading(e.target.value)}
              placeholder="Subtítulo de la sección"
              className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {editNuestrosCards.map((card, idx) => (
                <div key={idx} className="bg-white p-3 rounded-lg border border-gray-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-gray-500">Tarjeta #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setEditNuestrosCards((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="text-red-500 hover:text-red-700 p-1"
                      title="Eliminar tarjeta"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={card.title}
                    onChange={(e) =>
                      setEditNuestrosCards((prev) =>
                        prev.map((c, i) => (i === idx ? { ...c, title: e.target.value } : c))
                      )
                    }
                    placeholder="Título"
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                  />
                  <textarea
                    rows={2}
                    value={card.description}
                    onChange={(e) =>
                      setEditNuestrosCards((prev) =>
                        prev.map((c, i) =>
                          i === idx ? { ...c, description: e.target.value } : c
                        )
                      )
                    }
                    placeholder="Descripción"
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                  />
                  <input
                    type="text"
                    value={card.image}
                    onChange={(e) =>
                      setEditNuestrosCards((prev) =>
                        prev.map((c, i) => (i === idx ? { ...c, image: e.target.value } : c))
                      )
                    }
                    placeholder="URL imagen"
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Bloques Banner CTA (Cita + Contáctenos) */}
          <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-700">
                Bloques Banner CTA (Cita + Contáctenos)
              </label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                className="h-7 text-xs gap-1"
                onClick={() =>
                  setEditCtaBanners((prev) => [
                    ...prev,
                    { eyebrow: '', quote: '', buttonText: 'Contáctenos', buttonHref: '#contacto', image: '' },
                  ])
                }
              >
                <Plus className="w-3.5 h-3.5" /> Agregar Banner CTA
              </Button>
            </div>
            <div className="space-y-3">
              {editCtaBanners.map((cta, idx) => (
                <div key={idx} className="bg-white p-3 rounded-lg border border-gray-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-gray-500">Banner CTA #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => setEditCtaBanners((prev) => prev.filter((_, i) => i !== idx))}
                      className="text-red-500 hover:text-red-700 p-1"
                      title="Eliminar Banner CTA"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={cta.eyebrow}
                      onChange={(e) =>
                        setEditCtaBanners((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, eyebrow: e.target.value } : item))
                        )
                      }
                      placeholder="Etiqueta superior (ej. CITA)"
                      className="px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                    />
                    <input
                      type="text"
                      value={cta.buttonText}
                      onChange={(e) =>
                        setEditCtaBanners((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, buttonText: e.target.value } : item))
                        )
                      }
                      placeholder="Texto del botón"
                      className="px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                    />
                  </div>
                  <input
                    type="text"
                    value={cta.quote}
                    onChange={(e) =>
                      setEditCtaBanners((prev) =>
                        prev.map((item, i) => (i === idx ? { ...item, quote: e.target.value } : item))
                      )
                    }
                    placeholder="Texto o frase principal"
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                  />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={cta.buttonHref}
                      onChange={(e) =>
                        setEditCtaBanners((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, buttonHref: e.target.value } : item))
                        )
                      }
                      placeholder="Enlace del botón (ej. #contacto)"
                      className="px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                    />
                    <input
                      type="text"
                      value={cta.image}
                      onChange={(e) =>
                        setEditCtaBanners((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, image: e.target.value } : item))
                        )
                      }
                      placeholder="URL imagen de fondo"
                      className="px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bloque CONSULTORÍA (Proceso en 4 Pasos) */}
          <div className="space-y-3 bg-gray-50 p-4 rounded-xl border border-gray-200">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-gray-700">
                Bloque CONSULTORÍA (Proceso en 4 Pasos)
              </label>
              <label className="flex items-center gap-2 text-xs font-medium text-gray-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={editWorkProcessEnabled}
                  onChange={(e) => setEditWorkProcessEnabled(e.target.checked)}
                />
                Activar bloque
              </label>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <input
                type="text"
                value={editWorkProcessEyebrow}
                onChange={(e) => setEditWorkProcessEyebrow(e.target.value)}
                placeholder="Etiqueta (ej. CONSULTORÍA)"
                className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs"
              />
              <input
                type="text"
                value={editWorkProcessHeading}
                onChange={(e) => setEditWorkProcessHeading(e.target.value)}
                placeholder="Título principal"
                className="px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {editWorkSteps.map((step, idx) => (
                <div key={idx} className="bg-white p-3 rounded-lg border border-gray-200 space-y-2">
                  <span className="text-[11px] font-bold text-gray-500">Paso #{idx + 1}</span>
                  <input
                    type="text"
                    value={step.title}
                    onChange={(e) =>
                      setEditWorkSteps((prev) =>
                        prev.map((s, i) => (i === idx ? { ...s, title: e.target.value } : s))
                      )
                    }
                    placeholder="Título del paso"
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                  />
                  <input
                    type="text"
                    value={step.subtitle}
                    onChange={(e) =>
                      setEditWorkSteps((prev) =>
                        prev.map((s, i) => (i === idx ? { ...s, subtitle: e.target.value } : s))
                      )
                    }
                    placeholder="Descripción corta"
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                  />
                  <input
                    type="text"
                    value={step.image}
                    onChange={(e) =>
                      setEditWorkSteps((prev) =>
                        prev.map((s, i) => (i === idx ? { ...s, image: e.target.value } : s))
                      )
                    }
                    placeholder="URL imagen"
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded text-xs"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Activar módulo "Asesoría especializada con nuestros profesionales" */}
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
            <label className="flex items-center gap-2.5 text-xs font-bold text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={editContactModuleEnabled}
                onChange={(e) => setEditContactModuleEnabled(e.target.checked)}
              />
              Activar módulo &quot;Asesoría especializada con nuestros profesionales&quot;
            </label>
          </div>
        </Card>
      ) : subModule === 'topbar' ? (
        <Card className="p-6 bg-white border border-gray-200 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div>
              <h3 className="text-base font-extrabold text-brand-dark font-display">
                SOGA TopBar – Barra Superior Institucional
              </h3>
              <p className="text-xs text-gray-500">
                Edita teléfono, correo, horario, dirección, etiqueta y redes sociales de la barra superior.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-1.5 text-xs font-bold text-gray-700">
                <input
                  type="checkbox"
                  checked={tbVisible}
                  onChange={(e) => setTbVisible(e.target.checked)}
                />
                <span>Visible</span>
              </label>
              <Button
                size="sm"
                onClick={async () => {
                  if (!accessToken) return;
                  setFeedback(null);
                  const res = await fetch('/api/settings', {
                    method: 'PATCH',
                    headers: {
                      'Content-Type': 'application/json',
                      Authorization: `Bearer ${accessToken}`,
                    },
                    body: JSON.stringify({
                      key: 'topbar_config',
                      value: {
                        visible: tbVisible,
                        phone: tbPhone.trim(),
                        email: tbEmail.trim(),
                        schedule: tbSchedule.trim(),
                        address: tbAddress.trim(),
                        badgeText: tbBadgeText.trim(),
                        instagramUrl: tbInstagram.trim(),
                        facebookUrl: tbFacebook.trim(),
                        linkedinUrl: tbLinkedin.trim(),
                      },
                      description: 'Configuración SOGA TopBar – Barra Superior Institucional',
                      is_public: true,
                    }),
                  });
                  const json = await res.json();
                  setFeedback(
                    res.ok && json.success
                      ? 'SOGA TopBar guardado en Supabase.'
                      : json.error || 'No se pudo guardar TopBar.'
                  );
                }}
              >
                Guardar TopBar
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-200 text-xs">
            {[
              { id: 'tb-phone', label: 'Teléfono', value: tbPhone, setter: setTbPhone },
              { id: 'tb-email', label: 'Correo', value: tbEmail, setter: setTbEmail },
              { id: 'tb-schedule', label: 'Horario', value: tbSchedule, setter: setTbSchedule },
              { id: 'tb-address', label: 'Dirección', value: tbAddress, setter: setTbAddress },
              { id: 'tb-badge', label: 'Etiqueta derecha', value: tbBadgeText, setter: setTbBadgeText },
              { id: 'tb-ig', label: 'Instagram URL', value: tbInstagram, setter: setTbInstagram },
              { id: 'tb-fb', label: 'Facebook URL', value: tbFacebook, setter: setTbFacebook },
              { id: 'tb-li', label: 'LinkedIn URL', value: tbLinkedin, setter: setTbLinkedin },
            ].map((field) => (
              <div key={field.id} className="space-y-1.5">
                <label className="font-bold text-gray-700 block">{field.label}</label>
                <div className="flex items-center gap-1.5">
                  <input
                    id={field.id}
                    value={field.value}
                    onChange={(e) => field.setter(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-lg border border-gray-200 bg-white"
                    placeholder={`Sin ${field.label.toLowerCase()} (oculto)`}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById(field.id) as HTMLInputElement | null;
                      el?.focus();
                      el?.select();
                    }}
                    className="p-2 rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-100"
                    title={`Editar ${field.label}`}
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => field.setter('')}
                    className="p-2 rounded-lg border border-red-200 bg-white text-red-600 hover:bg-red-50"
                    title={`Eliminar ${field.label}`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      ) : subModule === 'footer' ? (
        <Card className="p-6 bg-white border border-gray-200 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div>
              <h3 className="text-base font-extrabold text-brand-dark font-display">
                Módulo de Gestión del Footer y Contacto Institucional
              </h3>
              <p className="text-xs text-gray-500">
                Modifica o quita enlaces, textos de marca y datos institucionales (teléfono, correo y dirección).
              </p>
            </div>
            <Button
              size="sm"
              onClick={async () => {
                if (!accessToken) return;
                setFeedback(null);
                const res = await fetch('/api/settings', {
                  method: 'PATCH',
                  headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${accessToken}`,
                  },
                  body: JSON.stringify({
                    key: 'footer_config',
                    value: {
                      logoUrl: footerLogoUrl.trim() || '/images/logo.jpg',
                      brandText: footerBrandText.trim() || 'TIENDA SOGA',
                      description: footerDescription.trim(),
                      certificationText: footerCertText.trim(),
                      phone: footerPhone.trim(),
                      email: footerEmail.trim(),
                      address: footerAddress.trim(),
                      servicesTitle: footerServicesTitle.trim(),
                      contactTitle: footerContactTitle.trim(),
                      serviceLinks: footerServiceLinks,
                      quickLinks: footerQuickLinks,
                    },
                    description: 'Configuración dinámica del Footer y Contacto Institucional',
                    is_public: true,
                  }),
                });
                const json = await res.json();
                setFeedback(
                  res.ok && json.success
                    ? 'Footer y contacto institucional guardados en Supabase.'
                    : json.error || 'No se pudo guardar el footer.'
                );
              }}
            >
              Guardar Footer
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl border border-gray-200 text-xs">
            <div className="space-y-2">
              <label className="font-bold text-gray-700 block">Logo Footer (URL)</label>
              <input
                value={footerLogoUrl}
                onChange={(e) => setFooterLogoUrl(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white"
              />
              <label className="font-bold text-gray-700 block">Nombre de Marca</label>
              <input
                value={footerBrandText}
                onChange={(e) => setFooterBrandText(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white"
              />
              <label className="font-bold text-gray-700 block">Descripción Institucional</label>
              <textarea
                rows={3}
                value={footerDescription}
                onChange={(e) => setFooterDescription(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white"
              />
            </div>
            <div className="space-y-2">
              <label className="font-bold text-gray-700 block">Certificación (ej: ISO 14001)</label>
              <input
                value={footerCertText}
                onChange={(e) => setFooterCertText(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white"
              />
              <label className="font-bold text-gray-700 block">Teléfono / PBX / Celular</label>
              <input
                value={footerPhone}
                onChange={(e) => setFooterPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white"
              />
              <label className="font-bold text-gray-700 block">Correo Institucional</label>
              <input
                value={footerEmail}
                onChange={(e) => setFooterEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white"
              />
              <label className="font-bold text-gray-700 block">Dirección Sede</label>
              <input
                value={footerAddress}
                onChange={(e) => setFooterAddress(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white"
              />
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-1 min-w-[220px]">
                <input
                  value={footerServicesTitle}
                  onChange={(e) => setFooterServicesTitle(e.target.value)}
                  className="font-bold text-gray-700 px-2.5 py-1 rounded-lg border border-gray-200 bg-white flex-1"
                  placeholder="Título sección servicios (vacío para ocultar)"
                />
                <button
                  type="button"
                  onClick={() => setFooterServicesTitle('')}
                  className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                  title="Eliminar título"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setFooterServiceLinks((prev) => [
                    ...prev,
                    { label: 'Nuevo Servicio', href: '/servicios/', visible: true },
                  ])
                }
                className="gap-1 text-[11px]"
              >
                <Plus className="w-3 h-3" />
                <span>Agregar</span>
              </Button>
            </div>
            <div className="divide-y divide-gray-100 border border-gray-200 rounded-xl overflow-hidden">
              {footerServiceLinks.map((lnk, idx) => (
                <div key={idx} className="p-2.5 flex flex-wrap items-center gap-2 bg-white">
                  <input
                    id={`footer-srv-label-${idx}`}
                    value={lnk.label}
                    onChange={(e) => {
                      const next = [...footerServiceLinks];
                      next[idx] = { ...next[idx], label: e.target.value };
                      setFooterServiceLinks(next);
                    }}
                    className="flex-1 min-w-[150px] px-2.5 py-1.5 rounded-lg border border-gray-200"
                  />
                  <input
                    value={lnk.href}
                    onChange={(e) => {
                      const next = [...footerServiceLinks];
                      next[idx] = { ...next[idx], href: e.target.value };
                      setFooterServiceLinks(next);
                    }}
                    className="flex-1 min-w-[150px] px-2.5 py-1.5 rounded-lg border border-gray-200"
                  />
                  <label className="flex items-center gap-1 font-semibold text-gray-700 px-1.5">
                    <input
                      type="checkbox"
                      checked={lnk.visible}
                      onChange={(e) => {
                        const next = [...footerServiceLinks];
                        next[idx] = { ...next[idx], visible: e.target.checked };
                        setFooterServiceLinks(next);
                      }}
                    />
                    <span>Visible</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById(`footer-srv-label-${idx}`) as HTMLInputElement | null;
                      el?.focus();
                      el?.select();
                    }}
                    className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50"
                    title="Editar enlace"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setFooterServiceLinks((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                    title="Eliminar enlace"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-1 min-w-[220px]">
                <input
                  value={footerContactTitle}
                  onChange={(e) => setFooterContactTitle(e.target.value)}
                  className="font-bold text-gray-700 px-2.5 py-1 rounded-lg border border-gray-200 bg-white flex-1"
                  placeholder="Título sección contacto (vacío para ocultar)"
                />
                <button
                  type="button"
                  onClick={() => setFooterContactTitle('')}
                  className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                  title="Eliminar título"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setFooterQuickLinks((prev) => [
                    ...prev,
                    { label: 'Nuevo Enlace', href: '/', visible: true },
                  ])
                }
                className="gap-1 text-[11px]"
              >
                <Plus className="w-3 h-3" />
                <span>Agregar</span>
              </Button>
            </div>
            <div className="divide-y divide-gray-100 border border-gray-200 rounded-xl overflow-hidden">
              {footerQuickLinks.map((lnk, idx) => (
                <div key={idx} className="p-2.5 flex flex-wrap items-center gap-2 bg-white">
                  <input
                    id={`footer-srv-label-${idx}`}
                    value={lnk.label}
                    onChange={(e) => {
                      const next = [...footerQuickLinks];
                      next[idx] = { ...next[idx], label: e.target.value };
                      setFooterQuickLinks(next);
                    }}
                    className="flex-1 min-w-[150px] px-2.5 py-1.5 rounded-lg border border-gray-200"
                  />
                  <input
                    value={lnk.href}
                    onChange={(e) => {
                      const next = [...footerQuickLinks];
                      next[idx] = { ...next[idx], href: e.target.value };
                      setFooterQuickLinks(next);
                    }}
                    className="flex-1 min-w-[150px] px-2.5 py-1.5 rounded-lg border border-gray-200"
                  />
                  <label className="flex items-center gap-1 font-semibold text-gray-700 px-1.5">
                    <input
                      type="checkbox"
                      checked={lnk.visible}
                      onChange={(e) => {
                        const next = [...footerQuickLinks];
                        next[idx] = { ...next[idx], visible: e.target.checked };
                        setFooterQuickLinks(next);
                      }}
                    />
                    <span>Visible</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById(`footer-srv-label-${idx}`) as HTMLInputElement | null;
                      el?.focus();
                      el?.select();
                    }}
                    className="p-1.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50"
                    title="Editar enlace"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setFooterQuickLinks((prev) => prev.filter((_, i) => i !== idx))
                    }
                    className="p-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                    title="Eliminar enlace"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </Card>
      ) : (
      <Card className="p-0 overflow-hidden border border-gray-200 bg-white">
        {loading ? (
          <div className="p-8 text-center text-xs text-gray-500">Consultando Supabase...</div>
        ) : items.length === 0 ? (
          <div className="p-8 text-center text-xs text-gray-500 space-y-2">
            <p>No hay registros aún en este módulo.</p>
            {(subModule === 'products' || subModule === 'categories' || subModule === 'services') && (
              <p className="text-emerald-700 font-semibold">
                Usa el botón &quot;Sincronizar Catálogo Base&quot; arriba para cargar los servicios y productos de Tienda SOGA en Supabase.
              </p>
            )}
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {items.map((item, idx) => {
              const isReorderable = subModule === 'services' || subModule === 'categories';
              return (
              <div
                key={String(item.id || item.key || idx)}
                draggable={isReorderable}
                onDragStart={() => isReorderable && setDraggedIndex(idx)}
                onDragOver={(e) => {
                  if (isReorderable) e.preventDefault();
                }}
                onDrop={() => {
                  if (isReorderable && draggedIndex !== null) {
                    handleDropReorder(subModule, draggedIndex, idx);
                  }
                }}
                onDragEnd={() => setDraggedIndex(null)}
                className={`p-4 flex flex-wrap items-center justify-between gap-3 text-xs transition-colors ${
                  draggedIndex === idx ? 'bg-emerald-50/70 opacity-70' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  {isReorderable && (
                    <div
                      className="p-1.5 rounded-lg border border-gray-200 bg-gray-50 text-gray-500 hover:text-brand-forest hover:border-brand-forest cursor-grab active:cursor-grabbing shrink-0"
                      title="Arrastra con el mouse para cambiar el orden"
                    >
                      <GripVertical className="w-4 h-4" />
                    </div>
                  )}
                  <div className="space-y-0.5">
                  <p className="font-bold text-brand-dark">
                    {String(
                      item.title ||
                        item.name ||
                        item.full_name ||
                        item.quote_number ||
                        item.email ||
                        item.key ||
                        item.action ||
                        item.id
                    )}
                  </p>
                  <p className="text-gray-500">
                    {subModule === 'products'
                      ? `SKU: ${String(item.sku || 'N/A')} • Stock: ${String(item.stock ?? 0)} • Precio: $${Number(item.base_price || 0).toLocaleString('es-CO')} COP`
                      : subModule === 'quotations'
                      ? `Subtotal: $${Number(item.subtotal || 0).toLocaleString('es-CO')} • IVA: $${Number(item.tax_amount || 0).toLocaleString('es-CO')} • Total: $${Number(item.total || 0).toLocaleString('es-CO')} ${String(item.currency || 'COP')}`
                      : subModule === 'settings'
                      ? `${String(item.description || '')} — ${JSON.stringify(item.value)}`
                      : String(
                          item.slug ||
                            item.email ||
                            item.subject ||
                            item.entity_type ||
                            item.category ||
                            ''
                        )}
                  </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {subModule === 'users' && typeof item.id === 'string' && (
                    <select
                      value={String(item.role || 'viewer')}
                      onChange={(e) => handleUpdateUser(String(item.id), { role: e.target.value })}
                      className="px-2.5 py-1 rounded-lg border border-gray-200 text-xs font-semibold"
                    >
                      <option value="admin">admin</option>
                      <option value="editor">editor</option>
                      <option value="client">client</option>
                      <option value="viewer">viewer</option>
                    </select>
                  )}

                  {subModule === 'quotations' && typeof item.id === 'string' && (
                    <select
                      value={String(item.status || 'DRAFT')}
                      onChange={(e) => handleStatusChange(`/api/quotations/${item.id}`, e.target.value)}
                      className="px-2.5 py-1 rounded-lg border border-gray-200 text-xs font-semibold"
                    >
                      <option value="DRAFT">DRAFT</option>
                      <option value="SENT">SENT</option>
                      <option value="APPROVED">APPROVED</option>
                      <option value="REJECTED">REJECTED</option>
                      <option value="EXPIRED">EXPIRED</option>
                    </select>
                  )}

                  {subModule === 'messages' && typeof item.id === 'string' && (
                    <select
                      value={String(item.status || 'NEW')}
                      onChange={(e) => handleStatusChange(`/api/contact/${item.id}`, e.target.value)}
                      className="px-2.5 py-1 rounded-lg border border-gray-200 text-xs font-semibold"
                    >
                      <option value="NEW">NEW</option>
                      <option value="IN_PROGRESS">IN_PROGRESS</option>
                      <option value="REPLIED">REPLIED</option>
                      <option value="ARCHIVED">ARCHIVED</option>
                    </select>
                  )}

                  {subModule !== 'users' && subModule !== 'quotations' && subModule !== 'messages' && (
                    <Badge variant={item.is_active === false ? 'default' : 'info'}>
                      {String(item.status || (item.is_active === false ? 'INACTIVO' : 'ACTIVO'))}
                    </Badge>
                  )}

                  {(subModule === 'products' ||
                    subModule === 'categories' ||
                    subModule === 'services' ||
                    subModule === 'customers' ||
                    subModule === 'settings') && (
                    <button
                      onClick={() => openEdit(item)}
                      className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700"
                      title="Editar"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {(subModule === 'services' || subModule === 'categories') &&
                    typeof item.id === 'string' && (
                    <>
                      <button
                        onClick={() => handleMoveItem(subModule, idx, 'up')}
                        disabled={idx === 0}
                        className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 disabled:opacity-30"
                        title="Mover arriba"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleMoveItem(subModule, idx, 'down')}
                        disabled={idx === items.length - 1}
                        className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 disabled:opacity-30"
                        title="Mover abajo"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}

                  {(subModule === 'services' || subModule === 'categories' || subModule === 'products') &&
                    typeof item.id === 'string' && (
                    <>
                      <button
                        onClick={() => handleDuplicateItem(subModule, item)}
                        className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700"
                        title="Duplicar"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleToggleItemActive(subModule, item)}
                        className={`p-1.5 rounded-lg border ${
                          item.is_active === false
                            ? 'border-emerald-200 hover:bg-emerald-50 text-emerald-700'
                            : 'border-amber-200 hover:bg-amber-50 text-amber-700'
                        }`}
                        title={item.is_active === false ? 'Activar' : 'Desactivar'}
                      >
                        <Power className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}

                  {(subModule === 'products' || subModule === 'categories' || subModule === 'services') &&
                    typeof item.id === 'string' && (
                    <button
                      onClick={() => handleDeleteItem(subModule, String(item.id))}
                      className="p-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-600"
                      title="Eliminar"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
              );
            })}
          </div>
        )}
      </Card>
      )}

      {editingItem && (
        <Modal
          isOpen={Boolean(editingItem)}
          onClose={() => setEditingItem(null)}
          title={`Editar ${subModule}`}
          maxWidth="2xl"
        >
          <div className="space-y-4 text-xs">
            {subModule === 'settings' ? (
              <div>
                <label className="font-bold text-gray-700 block mb-1">Valor JSON ({String(editingItem.key)})</label>
                <textarea
                  rows={5}
                  value={editValueJson}
                  onChange={(e) => setEditValueJson(e.target.value)}
                  className="w-full p-3 rounded-lg border border-gray-200 font-mono text-xs"
                />
              </div>
            ) : (
              <>
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Nombre / Título</label>
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200"
                  />
                </div>
                {(subModule === 'categories' || subModule === 'products' || subModule === 'services') && (
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Slug URL</label>
                    <input
                      value={editSlug}
                      onChange={(e) => setEditSlug(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200"
                    />
                  </div>
                )}
                {(subModule === 'categories' || subModule === 'services') && (
                  <>
                    <div>
                      <label className="font-bold text-gray-700 block mb-1">Descripción</label>
                      <textarea
                        rows={3}
                        value={editDesc}
                        onChange={(e) => setEditDesc(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200"
                      />
                    </div>
                    <div className={subModule === 'categories' ? 'grid grid-cols-2 gap-3' : ''}>
                      {subModule === 'categories' && (
                        <div>
                          <label className="font-bold text-gray-700 block mb-1">Orden</label>
                          <input
                            type="number"
                            min="0"
                            value={editSortOrder}
                            onChange={(e) => setEditSortOrder(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-gray-200"
                          />
                        </div>
                      )}
                      <div>
                        <div className="flex items-center justify-between mb-1 gap-2">
                          <label className="font-bold text-gray-700">
                            Banners Principales (URL o subir imagen)
                          </label>
                          <div className="flex items-center gap-1.5">
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => setEditBanners((prev) => [...prev, ''])}
                              className="gap-1 text-[11px]"
                            >
                              <Plus className="w-3 h-3" />
                              <span>Agregar Banner</span>
                            </Button>
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setEditBanners([]);
                                setEditImageUrl('');
                              }}
                              className="gap-1 text-[11px] border-red-200 text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="w-3 h-3" />
                              <span>Eliminar Banner</span>
                            </Button>
                          </div>
                        </div>
                        <div className="space-y-2">
                          {editBanners.map((bUrl, bIdx) => (
                            <div key={bIdx} className="flex gap-2 items-center">
                              <input
                                value={bUrl}
                                onChange={(e) => {
                                  const next = [...editBanners];
                                  next[bIdx] = e.target.value;
                                  setEditBanners(next);
                                  if (bIdx === 0) setEditImageUrl(e.target.value);
                                }}
                                className="flex-1 px-3 py-2 rounded-lg border border-gray-200"
                                placeholder={`Banner #${bIdx + 1}: https://... o /images/...`}
                              />
                              <label className="cursor-pointer px-3 py-2 rounded-lg border border-gray-200 font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-1 shrink-0">
                                <Upload className="w-3.5 h-3.5" />
                                <span>{uploading ? '...' : 'Subir'}</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (!file || !accessToken) return;
                                    setUploading(true);
                                    try {
                                      const fd = new FormData();
                                      fd.append('file', file);
                                      fd.append('folder', subModule === 'services' ? 'services' : 'categories');
                                      const r = await fetch('/api/storage/upload', {
                                        method: 'POST',
                                        headers: { Authorization: `Bearer ${accessToken}` },
                                        body: fd,
                                      });
                                      const j = await r.json();
                                      if (r.ok && j.success && j.data?.publicUrl) {
                                        const next = [...editBanners];
                                        next[bIdx] = j.data.publicUrl;
                                        setEditBanners(next);
                                        if (bIdx === 0) setEditImageUrl(j.data.publicUrl);
                                      }
                                    } finally {
                                      setUploading(false);
                                    }
                                  }}
                                />
                              </label>
                              <button
                                type="button"
                                onClick={() => {
                                  const next = editBanners.filter((_, i) => i !== bIdx);
                                  setEditBanners(next);
                                  setEditImageUrl(next[0] || '');
                                }}
                                className="p-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                                title="Eliminar banner"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-gray-100">
                          <div>
                            <label className="text-[10px] font-bold text-gray-500 block mb-0.5">
                              Botón Principal
                            </label>
                            <input
                              value={editBannerCtaText}
                              onChange={(e) => setEditBannerCtaText(e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs"
                              placeholder="Solicitar Asesoría y Cotización"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-gray-500 block mb-0.5">
                              Enlace Botón
                            </label>
                            <input
                              value={editBannerCtaHref}
                              onChange={(e) => setEditBannerCtaHref(e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs"
                              placeholder="#contact"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-bold text-gray-500 block mb-0.5">
                              Botón Teléfono
                            </label>
                            <input
                              value={editBannerPhone}
                              onChange={(e) => setEditBannerPhone(e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 text-xs"
                              placeholder="316 5321122"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
                {(subModule === 'products' || subModule === 'services') && (
                  <div>
                    <label className="font-bold text-gray-700 block mb-1">Precio Base (COP)</label>
                    <input
                      type="number"
                      value={editPrice}
                      onChange={(e) => setEditPrice(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200"
                    />
                  </div>
                )}
                {(subModule === 'services' || subModule === 'categories') && (
                  <div className="space-y-2 pt-2 border-t border-gray-100">
                    <p className="font-bold text-gray-800">
                      Orden de los Bloques en la Página (Mover ↑ / ↓)
                    </p>
                    <div className="space-y-1.5">
                      {editBlockOrder.map((blkKey, idx) => {
                        const labels: Record<string, string> = {
                          asesoria: 'Bloques Asesoría TIENDA SOGA',
                          nuestros: 'Bloque Nuestros Servicios',
                          casos: 'Bloque CASOS DE ÉXITO',
                          cta: 'Bloques Banner CTA (Cita + Contáctenos)',
                          work_process: 'Bloque CONSULTORÍA (4 Pasos)',
                        };
                        return (
                          <div
                            key={blkKey}
                            className="flex items-center justify-between px-3 py-2 rounded-lg bg-emerald-50/50 border border-emerald-200 text-xs"
                          >
                            <span className="font-semibold text-gray-800">
                              {idx + 1}. {labels[blkKey] || blkKey}
                            </span>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => {
                                  if (idx === 0) return;
                                  setEditBlockOrder((prev) => {
                                    const next = [...prev];
                                    [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                                    return next;
                                  });
                                }}
                                className="p-1 rounded bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-40"
                                title="Subir"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === editBlockOrder.length - 1}
                                onClick={() => {
                                  if (idx === editBlockOrder.length - 1) return;
                                  setEditBlockOrder((prev) => {
                                    const next = [...prev];
                                    [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
                                    return next;
                                  });
                                }}
                                className="p-1 rounded bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-40"
                                title="Bajar"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
                {(subModule === 'services' || subModule === 'categories') && (
                  <div className="space-y-3 pt-2 border-t border-gray-100">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-gray-800">3 Bloques (Tarjetas Interactivas)</p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setEditBlocks((prev) => [...prev, { title: '', desc: '', image: '' }])
                        }
                        className="gap-1 text-[11px]"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Agregar Bloque</span>
                      </Button>
                    </div>
                    {editBlocks.map((_, bIdx) => (
                      <div key={bIdx} className="p-3 rounded-xl bg-gray-50 border border-gray-200 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-brand-forest">Bloque {bIdx + 1}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setEditBlocks((prev) => prev.filter((_, i) => i !== bIdx))
                            }
                            className="text-red-600 hover:underline text-[11px] font-semibold"
                          >
                            Eliminar
                          </button>
                        </div>
                        <input
                          value={editBlocks[bIdx]?.title || ''}
                          onChange={(e) => {
                            const next = [...editBlocks];
                            next[bIdx] = { ...next[bIdx], title: e.target.value };
                            setEditBlocks(next);
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                          placeholder={`Título del bloque ${bIdx + 1} (opcional)`}
                        />
                        <textarea
                          rows={2}
                          value={editBlocks[bIdx]?.desc || ''}
                          onChange={(e) => {
                            const next = [...editBlocks];
                            next[bIdx] = { ...next[bIdx], desc: e.target.value };
                            setEditBlocks(next);
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                          placeholder={`Descripción del bloque ${bIdx + 1} (opcional)`}
                        />
                        <div className="flex gap-2">
                          <input
                            value={editBlocks[bIdx]?.image || ''}
                            onChange={(e) => {
                              const next = [...editBlocks];
                              next[bIdx] = { ...next[bIdx], image: e.target.value };
                              setEditBlocks(next);
                            }}
                            className="flex-1 px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                            placeholder="URL imagen del bloque"
                          />
                          <label className="cursor-pointer px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white font-semibold text-gray-700 hover:bg-gray-100 flex items-center gap-1 shrink-0">
                            <Upload className="w-3 h-3" />
                            <span>{uploading ? '...' : 'Subir'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (!file || !accessToken) return;
                                setUploading(true);
                                try {
                                  const fd = new FormData();
                                  fd.append('file', file);
                                  fd.append('folder', subModule === 'services' ? 'services' : 'categories');
                                  const r = await fetch('/api/storage/upload', {
                                    method: 'POST',
                                    headers: { Authorization: `Bearer ${accessToken}` },
                                    body: fd,
                                  });
                                  const j = await r.json();
                                  if (r.ok && j.success && j.data?.publicUrl) {
                                    const next = [...editBlocks];
                                    next[bIdx] = { ...next[bIdx], image: j.data.publicUrl };
                                    setEditBlocks(next);
                                  }
                                } finally {
                                  setUploading(false);
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {(subModule === 'services' || subModule === 'categories') && (
                  <div className="space-y-3 pt-2 border-t border-gray-100">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-gray-800">
                        Bloques Asesoría TIENDA SOGA (Múltiples)
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setEditAsesoriaBlocks((prev) => [
                            ...prev,
                            {
                              eyebrow: 'ASESORÍA TIENDA SOGA',
                              title: '',
                              description: '',
                              image: '',
                              bulletsText: '',
                            },
                          ])
                        }
                        className="gap-1 text-[11px]"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Agregar Bloque</span>
                      </Button>
                    </div>
                    {editAsesoriaBlocks.map((ab, aIdx) => (
                      <div key={aIdx} className="p-3 rounded-xl bg-emerald-50/50 border border-emerald-200 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-emerald-800">Bloque Asesoría #{aIdx + 1}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setEditAsesoriaBlocks((prev) => prev.filter((_, i) => i !== aIdx))
                            }
                            className="text-red-600 hover:underline text-[11px] font-semibold"
                          >
                            Eliminar
                          </button>
                        </div>
                        <input
                          value={ab.eyebrow}
                          onChange={(e) => {
                            const next = [...editAsesoriaBlocks];
                            next[aIdx] = { ...next[aIdx], eyebrow: e.target.value };
                            setEditAsesoriaBlocks(next);
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                          placeholder="Etiqueta superior (ej: ASESORÍA TIENDA SOGA)"
                        />
                        <input
                          value={ab.title}
                          onChange={(e) => {
                            const next = [...editAsesoriaBlocks];
                            next[aIdx] = { ...next[aIdx], title: e.target.value };
                            setEditAsesoriaBlocks(next);
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                          placeholder="Título principal del bloque"
                        />
                        <textarea
                          rows={2}
                          value={ab.description}
                          onChange={(e) => {
                            const next = [...editAsesoriaBlocks];
                            next[aIdx] = { ...next[aIdx], description: e.target.value };
                            setEditAsesoriaBlocks(next);
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                          placeholder="Descripción narrativa del bloque"
                        />
                        <textarea
                          rows={3}
                          value={ab.bulletsText}
                          onChange={(e) => {
                            const next = [...editAsesoriaBlocks];
                            next[aIdx] = { ...next[aIdx], bulletsText: e.target.value };
                            setEditAsesoriaBlocks(next);
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                          placeholder="Puntos de la caja verde (uno por línea, ej: Diagnóstico Situacional)"
                        />
                        <div className="flex gap-2">
                          <input
                            value={ab.image}
                            onChange={(e) => {
                              const next = [...editAsesoriaBlocks];
                              next[aIdx] = { ...next[aIdx], image: e.target.value };
                              setEditAsesoriaBlocks(next);
                            }}
                            className="flex-1 px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                            placeholder="URL de imagen vertical"
                          />
                          <label className="cursor-pointer px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white font-semibold text-gray-700 hover:bg-gray-100 flex items-center gap-1 shrink-0">
                            <Upload className="w-3 h-3" />
                            <span>{uploading ? '...' : 'Subir'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (!file || !accessToken) return;
                                setUploading(true);
                                try {
                                  const fd = new FormData();
                                  fd.append('file', file);
                                  fd.append('folder', subModule === 'services' ? 'services' : 'categories');
                                  const r = await fetch('/api/storage/upload', {
                                    method: 'POST',
                                    headers: { Authorization: `Bearer ${accessToken}` },
                                    body: fd,
                                  });
                                  const j = await r.json();
                                  if (r.ok && j.success && j.data?.publicUrl) {
                                    const next = [...editAsesoriaBlocks];
                                    next[aIdx] = { ...next[aIdx], image: j.data.publicUrl };
                                    setEditAsesoriaBlocks(next);
                                  }
                                } finally {
                                  setUploading(false);
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {(subModule === 'services' || subModule === 'categories') && (
                  <div className="space-y-3 pt-2 border-t border-gray-100">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-gray-800">
                        Bloque Nuestros Servicios (Múltiples Tarjetas)
                      </p>
                      <div className="flex items-center gap-2">
                        <select
                          value={editNuestrosFontSize}
                          onChange={(e) => setEditNuestrosFontSize(e.target.value as 'sm' | 'md' | 'lg' | 'xl')}
                          className="px-2 py-1 rounded-lg border border-gray-300 bg-white text-[11px] font-semibold text-gray-700"
                          title="Tamaño de letra"
                        >
                          <option value="sm">Letra Pequeña</option>
                          <option value="md">Letra Normal</option>
                          <option value="lg">Letra Grande</option>
                          <option value="xl">Letra Extra Grande</option>
                        </select>
                        <select
                          value={editNuestrosRows}
                          onChange={(e) => setEditNuestrosRows(Number(e.target.value))}
                          className="px-2 py-1 rounded-lg border border-gray-300 bg-white text-[11px] font-semibold text-gray-700"
                          title="Cantidad de filas"
                        >
                          <option value={1}>1 Fila</option>
                          <option value={2}>2 Filas</option>
                          <option value={3}>3 Filas</option>
                          <option value={0}>Todas las filas</option>
                        </select>
                        <select
                          value={editNuestrosBg}
                          onChange={(e) => setEditNuestrosBg(e.target.value as 'light' | 'dark')}
                          className="px-2 py-1 rounded-lg border border-gray-300 bg-white text-[11px] font-semibold text-gray-700"
                          title="Color de fondo"
                        >
                          <option value="light">Fondo Blanco</option>
                          <option value="dark">Fondo Oscuro</option>
                        </select>
                        <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setEditNuestrosCards((prev) => [
                            ...prev,
                            { title: '', description: '', image: '', detailsText: '' },
                          ])
                        }
                        className="gap-1 text-[11px]"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Agregar Tarjeta</span>
                      </Button>
                      </div>
                    </div>
                    <input
                      value={editNuestrosSubheading}
                      onChange={(e) => setEditNuestrosSubheading(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                      placeholder="Subtítulo (ej: Servicios de Asesoría a nuestros clientes)"
                    />
                    {editNuestrosCards.map((nc, nIdx) => (
                      <div key={nIdx} className="p-3 rounded-xl bg-sky-50/50 border border-sky-200 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sky-900">Tarjeta Servicio #{nIdx + 1}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setEditNuestrosCards((prev) => prev.filter((_, i) => i !== nIdx))
                            }
                            className="text-red-600 hover:underline text-[11px] font-semibold"
                          >
                            Eliminar
                          </button>
                        </div>
                        <input
                          value={nc.title}
                          onChange={(e) => {
                            const next = [...editNuestrosCards];
                            next[nIdx] = { ...next[nIdx], title: e.target.value };
                            setEditNuestrosCards(next);
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                          placeholder="Título de la tarjeta (ej: Elaboración de PGIRS)"
                        />
                        <textarea
                          rows={2}
                          value={nc.description}
                          onChange={(e) => {
                            const next = [...editNuestrosCards];
                            next[nIdx] = { ...next[nIdx], description: e.target.value };
                            setEditNuestrosCards(next);
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                          placeholder="Descripción breve de la tarjeta"
                        />
                        <textarea
                          rows={2}
                          value={nc.detailsText}
                          onChange={(e) => {
                            const next = [...editNuestrosCards];
                            next[nIdx] = { ...next[nIdx], detailsText: e.target.value };
                            setEditNuestrosCards(next);
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                          placeholder="Detalles técnicos (uno por línea, opcional)"
                        />
                        <div className="flex gap-2">
                          <input
                            value={nc.image}
                            onChange={(e) => {
                              const next = [...editNuestrosCards];
                              next[nIdx] = { ...next[nIdx], image: e.target.value };
                              setEditNuestrosCards(next);
                            }}
                            className="flex-1 px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                            placeholder="URL imagen de tarjeta"
                          />
                          <label className="cursor-pointer px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white font-semibold text-gray-700 hover:bg-gray-100 flex items-center gap-1 shrink-0">
                            <Upload className="w-3 h-3" />
                            <span>{uploading ? '...' : 'Subir'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (!file || !accessToken) return;
                                setUploading(true);
                                try {
                                  const fd = new FormData();
                                  fd.append('file', file);
                                  fd.append('folder', subModule === 'services' ? 'services' : 'categories');
                                  const r = await fetch('/api/storage/upload', {
                                    method: 'POST',
                                    headers: { Authorization: `Bearer ${accessToken}` },
                                    body: fd,
                                  });
                                  const j = await r.json();
                                  if (r.ok && j.success && j.data?.publicUrl) {
                                    const next = [...editNuestrosCards];
                                    next[nIdx] = { ...next[nIdx], image: j.data.publicUrl };
                                    setEditNuestrosCards(next);
                                  }
                                } finally {
                                  setUploading(false);
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {subModule === 'products' && (
                  <>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-bold text-gray-700 block mb-1">Categoría</label>
                        <select
                          value={editCategoryId}
                          onChange={(e) => setEditCategoryId(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white"
                        >
                          <option value="">Sin cambio / General</option>
                          {categoriesList.map((c) => (
                            <option key={String(c.id)} value={String(c.id)}>
                              {String(c.name)}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="font-bold text-gray-700 block mb-1">SKU</label>
                        <input
                          value={editSku}
                          onChange={(e) => setEditSku(e.target.value)}
                          className="w-full px-3 py-2 rounded-lg border border-gray-200"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="font-bold text-gray-700 block mb-1">Stock</label>
                      <input
                        type="number"
                        value={editStock}
                        onChange={(e) => setEditStock(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200"
                      />
                    </div>

                    {/* Galería de Fotos e Imágenes en Editar Producto */}
                    <div className="space-y-2.5 bg-gray-50/70 rounded-xl border border-gray-200 p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <label className="font-bold text-gray-700 block">
                            Fotos e Imágenes del Producto ({editProdImages.length})
                          </label>
                          <p className="text-[10px] text-gray-500">
                            La primera foto es la principal. Puede subir varias fotos a la vez.
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditProdImages((prev) => [...prev, ''])}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white border border-gray-300 text-gray-700 text-[10px] font-bold hover:bg-gray-100"
                          >
                            <Plus className="w-3 h-3" />
                            <span>URL</span>
                          </button>
                          <label className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-600 text-white text-[10px] font-bold hover:bg-emerald-700">
                            <Upload className="w-3 h-3" />
                            <span>{uploading ? 'Subiendo...' : 'Subir Fotos'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              multiple
                              className="hidden"
                              onChange={async (e) => {
                                const files = Array.from(e.target.files || []);
                                if (files.length === 0 || !accessToken) return;
                                setUploading(true);
                                try {
                                  const newUrls: string[] = [];
                                  for (const file of files) {
                                    const fd = new FormData();
                                    fd.append('file', file);
                                    fd.append('folder', 'products');
                                    const r = await fetch('/api/storage/upload', {
                                      method: 'POST',
                                      headers: { Authorization: `Bearer ${accessToken}` },
                                      body: fd,
                                    });
                                    const j = await r.json();
                                    if (r.ok && j.success && j.data?.publicUrl) {
                                      newUrls.push(String(j.data.publicUrl));
                                    }
                                  }
                                  if (newUrls.length > 0) {
                                    setEditProdImages((prev) => {
                                      const next = [...prev, ...newUrls];
                                      if (next[0]) setEditImageUrl(next[0]);
                                      return next;
                                    });
                                  }
                                } finally {
                                  setUploading(false);
                                  e.target.value = '';
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>

                      {editProdImages.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {editProdImages.map((imgUrl, idx) => (
                            <div
                              key={idx}
                              className="bg-white rounded-lg border border-gray-200 p-2 flex items-center gap-2"
                            >
                              <div className="w-12 h-12 rounded bg-gray-50 border border-gray-100 overflow-hidden shrink-0 flex items-center justify-center">
                                {imgUrl ? (
                                  <img
                                    src={imgUrl}
                                    alt={`Foto ${idx + 1}`}
                                    className="w-full h-full object-contain"
                                  />
                                ) : (
                                  <span className="text-[9px] text-gray-400">URL</span>
                                )}
                              </div>
                              <div className="flex-1 min-w-0 space-y-1">
                                <div className="flex items-center justify-between gap-1">
                                  {idx === 0 ? (
                                    <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px] font-extrabold uppercase">
                                      Principal
                                    </span>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setEditProdImages((prev) => {
                                          const next = [...prev];
                                          const [picked] = next.splice(idx, 1);
                                          const reordered = [picked, ...next];
                                          setEditImageUrl(reordered[0] || '');
                                          return reordered;
                                        })
                                      }
                                      className="text-[10px] font-bold text-emerald-700 hover:underline"
                                    >
                                      Hacer principal
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setEditProdImages((prev) => {
                                        const next = prev.filter((_, i) => i !== idx);
                                        setEditImageUrl(next[0] || '');
                                        return next;
                                      })
                                    }
                                    className="text-red-500 hover:text-red-700 text-xs font-bold px-1"
                                    title="Eliminar foto"
                                  >
                                    ✕
                                  </button>
                                </div>
                                <input
                                  value={imgUrl}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setEditProdImages((prev) => {
                                      const next = prev.map((u, i) => (i === idx ? val : u));
                                      if (idx === 0) setEditImageUrl(val);
                                      return next;
                                    });
                                  }}
                                  className="w-full px-2 py-1 rounded border border-gray-200 text-[10px] text-gray-600"
                                  placeholder="https://... o /images/..."
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[11px] text-gray-500 italic">
                          Sin fotos cargadas. Use &quot;Subir Fotos&quot; para agregar imágenes.
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="font-bold text-gray-700 block mb-1">Resumen del producto</label>
                      <textarea
                        rows={2}
                        value={editDesc}
                        onChange={(e) => setEditDesc(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200"
                      />
                    </div>
                    <div className="space-y-2 bg-gray-50/70 rounded-xl border border-gray-200 p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="font-bold text-gray-700 block">
                          Características destacadas (2 Columnas)
                        </label>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setEditHighlightRows((prev) => [
                                ...prev,
                                { label: '', value: '', isHeader: true },
                              ])
                            }
                            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white border border-gray-300 text-gray-700 text-[10px] font-bold hover:bg-gray-100"
                          >
                            <Plus className="w-3 h-3" />
                            <span>Subtítulo</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setEditHighlightRows((prev) => [...prev, { label: '', value: '' }])
                            }
                            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-emerald-600 text-white text-[10px] font-bold hover:bg-emerald-700"
                          >
                            <Plus className="w-3 h-3" />
                            <span>Fila</span>
                          </button>
                        </div>
                      </div>
                      <div className="rounded-lg border border-gray-200 overflow-hidden bg-white">
                        <div className="grid grid-cols-12 bg-[#e8edf3] border-b border-gray-200 text-[10px] font-extrabold text-gray-700">
                          <div className="col-span-5 px-2.5 py-1.5 border-r border-gray-200">Característica</div>
                          <div className="col-span-6 px-2.5 py-1.5">Detalle / Valor</div>
                          <div className="col-span-1 py-1.5 text-center">✕</div>
                        </div>
                        {editHighlightRows.map((row, idx) =>
                          row.isHeader ? (
                            <div
                              key={idx}
                              className="grid grid-cols-12 items-center bg-white border-b border-gray-200 last:border-b-0"
                            >
                              <div className="col-span-11 p-1.5">
                                <input
                                  value={row.label}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setEditHighlightRows((prev) =>
                                      prev.map((r, i) => (i === idx ? { ...r, label: val } : r))
                                    );
                                  }}
                                  className="w-full px-2 py-1 rounded border border-emerald-200 bg-emerald-50/40 text-xs font-extrabold text-gray-800"
                                  placeholder="Título de sección"
                                />
                              </div>
                              <div className="col-span-1 flex justify-center">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setEditHighlightRows((prev) =>
                                      prev.length > 1 ? prev.filter((_, i) => i !== idx) : [{ label: '', value: '' }]
                                    )
                                  }
                                  className="text-red-500 hover:text-red-700 text-xs font-bold px-1"
                                >
                                  ✕
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div
                              key={idx}
                              className="grid grid-cols-12 items-center border-b border-gray-200 last:border-b-0"
                            >
                              <div className="col-span-5 bg-[#eff2f6] p-1.5 border-r border-gray-200">
                                <input
                                  value={row.label}
                                  onPaste={(e) => {
                                    const text = e.clipboardData.getData('text');
                                    if (text.includes('\n') || text.includes('\t')) {
                                      const parsedRows = parsePastedSpecLines(text);
                                      if (parsedRows.length > 0) {
                                        e.preventDefault();
                                        setEditHighlightRows((prev) => [
                                          ...prev.slice(0, idx),
                                          ...parsedRows,
                                          ...prev.slice(idx + 1),
                                        ]);
                                      }
                                    }
                                  }}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setEditHighlightRows((prev) =>
                                      prev.map((r, i) => (i === idx ? { ...r, label: val } : r))
                                    );
                                  }}
                                  className="w-full px-2 py-1 rounded border border-gray-200 bg-white text-xs font-bold text-gray-800"
                                  placeholder="Característica"
                                />
                              </div>
                              <div className="col-span-6 bg-white p-1.5">
                                <input
                                  value={row.value}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setEditHighlightRows((prev) =>
                                      prev.map((r, i) => (i === idx ? { ...r, value: val } : r))
                                    );
                                  }}
                                  className="w-full px-2 py-1 rounded border border-gray-200 bg-white text-xs text-gray-700"
                                  placeholder="Detalle / Valor"
                                />
                              </div>
                              <div className="col-span-1 bg-white flex justify-center">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setEditHighlightRows((prev) =>
                                      prev.length > 1 ? prev.filter((_, i) => i !== idx) : [{ label: '', value: '' }]
                                    )
                                  }
                                  className="text-red-500 hover:text-red-700 text-xs font-bold px-1"
                                >
                                  ✕
                                </button>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    </div>
                    <div className="space-y-2 bg-gray-50/70 rounded-xl border border-gray-200 p-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="font-bold text-gray-700 block">
                          Especificaciones Técnicas (2 Columnas)
                        </label>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              setEditSpecRows((prev) => [...prev, { label: '', value: '', isHeader: true }])
                            }
                            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white border border-gray-300 text-gray-700 text-[10px] font-bold hover:bg-gray-100"
                          >
                            <Plus className="w-3 h-3" />
                            <span>Subtítulo</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setEditSpecRows((prev) => [...prev, { label: '', value: '' }])
                            }
                            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-emerald-600 text-white text-[10px] font-bold hover:bg-emerald-700"
                          >
                            <Plus className="w-3 h-3" />
                            <span>Fila</span>
                          </button>
                          <label className="cursor-pointer inline-flex items-center gap-1 px-2 py-1 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold hover:bg-emerald-100">
                            <Upload className="w-3 h-3" />
                            <span>{editDatasheetUrl ? 'Cambiar Ficha' : 'Subir Ficha PDF'}</span>
                            <input
                              type="file"
                              accept=".pdf,application/pdf,image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (!file || !accessToken) return;
                                setUploading(true);
                                try {
                                  const fd = new FormData();
                                  fd.append('file', file);
                                  fd.append('folder', 'products');
                                  const res = await fetch('/api/storage/upload', {
                                    method: 'POST',
                                    headers: { Authorization: `Bearer ${accessToken}` },
                                    body: fd,
                                  });
                                  const data = await res.json();
                                  const url = data?.data?.publicUrl || data?.url;
                                  if (res.ok && url) setEditDatasheetUrl(url);
                                } finally {
                                  setUploading(false);
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>
                      <div className="rounded-lg border border-gray-200 overflow-hidden bg-white">
                        <div className="grid grid-cols-12 bg-[#e8edf3] border-b border-gray-200 text-[10px] font-extrabold text-gray-700">
                          <div className="col-span-5 px-2.5 py-1.5 border-r border-gray-200">Parámetro</div>
                          <div className="col-span-6 px-2.5 py-1.5">Detalle</div>
                          <div className="col-span-1 py-1.5 text-center">✕</div>
                        </div>
                        {editSpecRows.map((row, idx) =>
                          row.isHeader ? (
                            <div
                              key={idx}
                              className="grid grid-cols-12 items-center bg-white border-b border-gray-200 last:border-b-0"
                            >
                              <div className="col-span-11 p-1.5">
                                <input
                                  value={row.label}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setEditSpecRows((prev) =>
                                      prev.map((r, i) => (i === idx ? { ...r, label: val } : r))
                                    );
                                  }}
                                  className="w-full px-2 py-1 rounded border border-emerald-200 bg-emerald-50/40 text-xs font-extrabold text-gray-800"
                                  placeholder="Título de sección"
                                />
                              </div>
                              <div className="col-span-1 flex justify-center">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setEditSpecRows((prev) =>
                                      prev.length > 1 ? prev.filter((_, i) => i !== idx) : [{ label: '', value: '' }]
                                    )
                                  }
                                  className="text-red-500 hover:text-red-700 text-xs font-bold px-1"
                                >
                                  ✕
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div
                              key={idx}
                              className="grid grid-cols-12 items-center border-b border-gray-200 last:border-b-0"
                            >
                              <div className="col-span-5 bg-[#eff2f6] p-1.5 border-r border-gray-200">
                                <input
                                  value={row.label}
                                  onPaste={(e) => {
                                    const text = e.clipboardData.getData('text');
                                    if (text.includes('\n') || text.includes('\t')) {
                                      const parsedRows = parsePastedSpecLines(text);
                                      if (parsedRows.length > 0) {
                                        e.preventDefault();
                                        setEditSpecRows((prev) => [
                                          ...prev.slice(0, idx),
                                          ...parsedRows,
                                          ...prev.slice(idx + 1),
                                        ]);
                                      }
                                    }
                                  }}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setEditSpecRows((prev) =>
                                      prev.map((r, i) => (i === idx ? { ...r, label: val } : r))
                                    );
                                  }}
                                  className="w-full px-2 py-1 rounded border border-gray-200 bg-white text-xs font-bold text-gray-800"
                                  placeholder="Parámetro"
                                />
                              </div>
                              <div className="col-span-6 bg-white p-1.5">
                                <input
                                  value={row.value}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setEditSpecRows((prev) =>
                                      prev.map((r, i) => (i === idx ? { ...r, value: val } : r))
                                    );
                                  }}
                                  className="w-full px-2 py-1 rounded border border-gray-200 bg-white text-xs text-gray-700"
                                  placeholder="Detalle"
                                />
                              </div>
                              <div className="col-span-1 bg-white flex justify-center">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setEditSpecRows((prev) =>
                                      prev.length > 1 ? prev.filter((_, i) => i !== idx) : [{ label: '', value: '' }]
                                    )
                                  }
                                  className="text-red-500 hover:text-red-700 text-xs font-bold px-1"
                                >
                                  ✕
                                </button>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                      {editDatasheetUrl && (
                        <p className="text-[10px] text-emerald-700 truncate">
                          Ficha actual: {editDatasheetUrl}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="font-bold text-gray-700 block mb-1">
                        Componentes Incluidos (uno por línea)
                      </label>
                      <textarea
                        rows={2}
                        value={editComponents}
                        onChange={(e) => setEditComponents(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-gray-700 block mb-1">Garantía y Normativa</label>
                      <input
                        value={editWarranty}
                        onChange={(e) => setEditWarranty(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-gray-200"
                      />
                    </div>
                    <label className="flex items-center gap-2 font-semibold">
                      <input
                        type="checkbox"
                        checked={editFeatured}
                        onChange={(e) => setEditFeatured(e.target.checked)}
                      />
                      <span>Producto Destacado</span>
                    </label>
                  </>
                )}
                {(subModule === 'services' || subModule === 'categories') && (
                  <div className="space-y-3 pt-2 border-t border-gray-100">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-gray-800">
                        Bloques Banner CTA (Cita + Contáctenos)
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          setEditCtaBanners((prev) => [
                            ...prev,
                            {
                              eyebrow: '',
                              quote: '',
                              buttonText: 'Contáctenos',
                              buttonHref: '/contacto',
                              image: '',
                            },
                          ])
                        }
                        className="gap-1 text-[11px]"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Agregar Banner CTA</span>
                      </Button>
                    </div>
                    {editCtaBanners.map((cb, cIdx) => (
                      <div key={cIdx} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-800">Banner CTA #{cIdx + 1}</span>
                          <button
                            type="button"
                            onClick={() =>
                              setEditCtaBanners((prev) => prev.filter((_, i) => i !== cIdx))
                            }
                            className="text-red-600 hover:underline text-[11px] font-semibold"
                          >
                            Eliminar
                          </button>
                        </div>
                        <input
                          value={cb.eyebrow}
                          onChange={(e) => {
                            const next = [...editCtaBanners];
                            next[cIdx] = { ...next[cIdx], eyebrow: e.target.value };
                            setEditCtaBanners(next);
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                          placeholder="Etiqueta superior (opcional)"
                        />
                        <textarea
                          rows={2}
                          value={cb.quote}
                          onChange={(e) => {
                            const next = [...editCtaBanners];
                            next[cIdx] = { ...next[cIdx], quote: e.target.value };
                            setEditCtaBanners(next);
                          }}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                          placeholder='Frase principal (ej: "Ingeniería ambiental para un futuro sin desperdicios...")'
                        />
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            value={cb.buttonText}
                            onChange={(e) => {
                              const next = [...editCtaBanners];
                              next[cIdx] = { ...next[cIdx], buttonText: e.target.value };
                              setEditCtaBanners(next);
                            }}
                            className="px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                            placeholder="Texto botón (Contáctenos)"
                          />
                          <input
                            value={cb.buttonHref}
                            onChange={(e) => {
                              const next = [...editCtaBanners];
                              next[cIdx] = { ...next[cIdx], buttonHref: e.target.value };
                              setEditCtaBanners(next);
                            }}
                            className="px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                            placeholder="Enlace (/contacto)"
                          />
                        </div>
                        <div className="flex gap-2">
                          <input
                            value={cb.image}
                            onChange={(e) => {
                              const next = [...editCtaBanners];
                              next[cIdx] = { ...next[cIdx], image: e.target.value };
                              setEditCtaBanners(next);
                            }}
                            className="flex-1 px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                            placeholder="URL imagen de fondo"
                          />
                          <label className="cursor-pointer px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white font-semibold text-gray-700 hover:bg-gray-100 flex items-center gap-1 shrink-0">
                            <Upload className="w-3 h-3" />
                            <span>{uploading ? '...' : 'Subir'}</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (!file || !accessToken) return;
                                setUploading(true);
                                try {
                                  const fd = new FormData();
                                  fd.append('file', file);
                                  fd.append('folder', subModule === 'services' ? 'services' : 'categories');
                                  const r = await fetch('/api/storage/upload', {
                                    method: 'POST',
                                    headers: { Authorization: `Bearer ${accessToken}` },
                                    body: fd,
                                  });
                                  const j = await r.json();
                                  if (r.ok && j.success && j.data?.publicUrl) {
                                    const next = [...editCtaBanners];
                                    next[cIdx] = { ...next[cIdx], image: j.data.publicUrl };
                                    setEditCtaBanners(next);
                                  }
                                } finally {
                                  setUploading(false);
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {(subModule === 'services' || subModule === 'categories') && (
                  <div className="space-y-3 pt-2 border-t border-gray-100">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-gray-800">
                        Bloque CONSULTORÍA (Proceso en 4 Pasos)
                      </p>
                      <label className="flex items-center gap-1.5 font-semibold text-emerald-700">
                        <input
                          type="checkbox"
                          checked={editWorkProcessEnabled}
                          onChange={(e) => setEditWorkProcessEnabled(e.target.checked)}
                        />
                        <span>Activar bloque</span>
                      </label>
                    </div>
                    <div className="space-y-2.5 p-3 rounded-xl bg-emerald-50/40 border border-emerald-200">
                        <input
                          value={editWorkProcessEyebrow}
                          onChange={(e) => setEditWorkProcessEyebrow(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                          placeholder="Etiqueta (CONSULTORÍA)"
                        />
                        <input
                          value={editWorkProcessHeading}
                          onChange={(e) => setEditWorkProcessHeading(e.target.value)}
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white"
                          placeholder="Título principal (Nuestro proceso de trabajo en 4 pasos claros y efectivos)"
                        />
                        <div className="flex justify-end">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() =>
                              setEditWorkSteps((prev) => [...prev, { title: '', subtitle: '', image: '' }])
                            }
                            className="gap-1 text-[11px]"
                          >
                            <Plus className="w-3 h-3" />
                            <span>Agregar Paso</span>
                          </Button>
                        </div>
                        {editWorkSteps.map((_, sIdx) => (
                          <div key={sIdx} className="p-2.5 rounded-lg bg-white border border-gray-200 space-y-1.5">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-brand-forest">Paso 0{sIdx + 1}</span>
                              <button
                                type="button"
                                onClick={() =>
                                  setEditWorkSteps((prev) => prev.filter((_, i) => i !== sIdx))
                                }
                                className="text-red-600 hover:underline text-[11px] font-semibold"
                              >
                                Eliminar
                              </button>
                            </div>
                            <input
                              value={editWorkSteps[sIdx]?.title || ''}
                              onChange={(e) => {
                                const next = [...editWorkSteps];
                                next[sIdx] = { ...next[sIdx], title: e.target.value };
                                setEditWorkSteps(next);
                              }}
                              className="w-full px-2.5 py-1 rounded border border-gray-200"
                              placeholder={`Título Paso 0${sIdx + 1}`}
                            />
                            <input
                              value={editWorkSteps[sIdx]?.subtitle || ''}
                              onChange={(e) => {
                                const next = [...editWorkSteps];
                                next[sIdx] = { ...next[sIdx], subtitle: e.target.value };
                                setEditWorkSteps(next);
                              }}
                              className="w-full px-2.5 py-1 rounded border border-gray-200"
                              placeholder={`Descripción Paso 0${sIdx + 1}`}
                            />
                            <div className="flex gap-2">
                              <input
                                value={editWorkSteps[sIdx]?.image || ''}
                                onChange={(e) => {
                                  const next = [...editWorkSteps];
                                  next[sIdx] = { ...next[sIdx], image: e.target.value };
                                  setEditWorkSteps(next);
                                }}
                                className="flex-1 px-2.5 py-1 rounded border border-gray-200"
                                placeholder="URL imagen paso (opcional)"
                              />
                              <label className="cursor-pointer px-2.5 py-1 rounded border border-gray-200 font-semibold text-gray-700 hover:bg-gray-100 flex items-center gap-1 shrink-0">
                                <Upload className="w-3 h-3" />
                                <span>{uploading ? '...' : 'Subir'}</span>
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={async (e) => {
                                    const file = e.target.files?.[0];
                                    if (!file || !accessToken) return;
                                    setUploading(true);
                                    try {
                                      const fd = new FormData();
                                      fd.append('file', file);
                                      fd.append('folder', subModule === 'services' ? 'services' : 'categories');
                                      const r = await fetch('/api/storage/upload', {
                                        method: 'POST',
                                        headers: { Authorization: `Bearer ${accessToken}` },
                                        body: fd,
                                      });
                                      const j = await r.json();
                                      if (r.ok && j.success && j.data?.publicUrl) {
                                        const next = [...editWorkSteps];
                                        next[sIdx] = { ...next[sIdx], image: j.data.publicUrl };
                                        setEditWorkSteps(next);
                                      }
                                    } finally {
                                      setUploading(false);
                                    }
                                  }}
                                />
                              </label>
                            </div>
                          </div>
                        ))}
                      </div>
                  </div>
                )}
                {(subModule === 'services' || subModule === 'categories') && (
                  <div className="space-y-3 pt-2 border-t border-gray-100">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-gray-800">
                        Bloque Marcación Reflectiva (Carrusel Tarjetas)
                      </p>
                      <div className="flex items-center gap-2">
                        <select
                          value={editGabBg}
                          onChange={(e) => setEditGabBg(e.target.value as 'light' | 'dark')}
                          className="px-2 py-1 rounded-lg border border-gray-300 bg-white text-[11px] font-semibold text-gray-700"
                          title="Color de fondo"
                        >
                          <option value="light">Fondo Light</option>
                          <option value="dark">Fondo Oscuro</option>
                        </select>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setEditGabCards((prev) => [...prev, { title: '', subtitle: '', imageSrc: '' }])
                          }
                          className="gap-1 text-[11px]"
                        >
                          <Plus className="w-3 h-3" />
                          <span>Agregar Tarjeta</span>
                        </Button>
                      </div>
                    </div>
                    <input
                      value={editGabHeading}
                      onChange={(e) => setEditGabHeading(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-xs"
                      placeholder="Título (ej. Marcación Reflectiva)"
                    />
                    {editGabCards.map((gc, gIdx) => (
                      <div key={gIdx} className="p-2.5 rounded-lg bg-emerald-50/40 border border-emerald-200 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-brand-forest text-[11px]">Gabinete #{gIdx + 1}</span>
                          <button
                            type="button"
                            onClick={() => setEditGabCards((prev) => prev.filter((_, i) => i !== gIdx))}
                            className="text-red-600 hover:underline text-[11px] font-semibold"
                          >
                            Eliminar
                          </button>
                        </div>
                        <input
                          value={gc.title}
                          onChange={(e) =>
                            setEditGabCards((prev) =>
                              prev.map((item, i) => (i === gIdx ? { ...item, title: e.target.value } : item))
                            )
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-xs"
                          placeholder="Título (ej. Amarillo Inflamables.)"
                        />
                        <input
                          value={gc.subtitle}
                          onChange={(e) =>
                            setEditGabCards((prev) =>
                              prev.map((item, i) => (i === gIdx ? { ...item, subtitle: e.target.value } : item))
                            )
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-xs"
                          placeholder="Subtítulo (ej. Líquidos y solventes inflamables)"
                        />
                        <div className="flex items-center gap-2">
                          <input
                            value={gc.imageSrc}
                            onChange={(e) =>
                              setEditGabCards((prev) =>
                                prev.map((item, i) => (i === gIdx ? { ...item, imageSrc: e.target.value } : item))
                              )
                            }
                            className="flex-1 px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-xs"
                            placeholder="URL imagen"
                          />
                          <label className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold hover:bg-gray-50">
                            <Upload className="w-3 h-3" />
                            <span>Subir</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (!file || !accessToken) return;
                                const fd = new FormData();
                                fd.append('file', file);
                                fd.append('folder', 'services');
                                const res = await fetch('/api/upload', {
                                  method: 'POST',
                                  headers: { Authorization: `Bearer ${accessToken}` },
                                  body: fd,
                                });
                                const data = await res.json();
                                if (data?.url) {
                                  setEditGabCards((prev) =>
                                    prev.map((item, i) => (i === gIdx ? { ...item, imageSrc: data.url } : item))
                                  );
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {(subModule === 'services' || subModule === 'categories') && (
                  <div className="space-y-3 pt-2 border-t border-gray-100">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-bold text-gray-800">
                        Bloque CASOS DE ÉXITO (Proyectos Finalizados)
                      </p>
                      <div className="flex items-center gap-2">
                        <label className="flex items-center gap-1.5 font-semibold text-emerald-700 text-xs">
                          <input
                            type="checkbox"
                            checked={editCasosEnabled}
                            onChange={(e) => setEditCasosEnabled(e.target.checked)}
                          />
                          <span>Activar</span>
                        </label>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setEditCasosCards((prev) => [...prev, { title: '', tag: '', image: '' }])
                          }
                          className="gap-1 text-[11px]"
                        >
                          <Plus className="w-3 h-3" />
                          <span>Agregar Proyecto</span>
                        </Button>
                      </div>
                    </div>
                    <input
                      value={editCasosEyebrow}
                      onChange={(e) => setEditCasosEyebrow(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-xs"
                      placeholder="Etiqueta (CASOS DE ÉXITO)"
                    />
                    <input
                      value={editCasosHeading}
                      onChange={(e) => setEditCasosHeading(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-xs"
                      placeholder="Disfrute de nuestros increíbles proyectos recientemente finalizados"
                    />
                    {editCasosCards.map((cc, cIdx) => (
                      <div key={cIdx} className="p-2.5 rounded-lg bg-emerald-50/40 border border-emerald-200 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-brand-forest text-[11px]">Proyecto #{cIdx + 1}</span>
                          <button
                            type="button"
                            onClick={() => setEditCasosCards((prev) => prev.filter((_, i) => i !== cIdx))}
                            className="text-red-600 hover:underline text-[11px] font-semibold"
                          >
                            Eliminar
                          </button>
                        </div>
                        <input
                          value={cc.title}
                          onChange={(e) =>
                            setEditCasosCards((prev) =>
                              prev.map((item, i) => (i === cIdx ? { ...item, title: e.target.value } : item))
                            )
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-xs"
                          placeholder="Título del proyecto"
                        />
                        <input
                          value={cc.tag}
                          onChange={(e) =>
                            setEditCasosCards((prev) =>
                              prev.map((item, i) => (i === cIdx ? { ...item, tag: e.target.value } : item))
                            )
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-xs"
                          placeholder="Categoría / Etiqueta"
                        />
                        <div className="flex items-center gap-2">
                          <input
                            value={cc.image}
                            onChange={(e) =>
                              setEditCasosCards((prev) =>
                                prev.map((item, i) => (i === cIdx ? { ...item, image: e.target.value } : item))
                              )
                            }
                            className="flex-1 px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-xs"
                            placeholder="URL de imagen"
                          />
                          <label className="cursor-pointer inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-xs font-semibold hover:bg-gray-50">
                            <Upload className="w-3 h-3" />
                            <span>Subir</span>
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={async (e) => {
                                const file = e.target.files?.[0];
                                if (!file || !accessToken) return;
                                const fd = new FormData();
                                fd.append('file', file);
                                fd.append('folder', subModule === 'services' ? 'services' : 'categories');
                                const res = await fetch('/api/upload', {
                                  method: 'POST',
                                  headers: { Authorization: `Bearer ${accessToken}` },
                                  body: fd,
                                });
                                const j = await res.json();
                                const uploaded = j?.data?.publicUrl || j?.url;
                                if (uploaded) {
                                  setEditCasosCards((prev) =>
                                    prev.map((item, i) => (i === cIdx ? { ...item, image: uploaded } : item))
                                  );
                                }
                              }}
                            />
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {(subModule === 'services' || subModule === 'categories') && (
                  <div className="pt-2 border-t border-gray-100">
                    <label className="flex items-center gap-2 font-bold text-gray-800">
                      <input
                        type="checkbox"
                        checked={editContactModuleEnabled}
                        onChange={(e) => setEditContactModuleEnabled(e.target.checked)}
                      />
                      <span>
                        Activar módulo &quot;Asesoría especializada con nuestros profesionales&quot;
                      </span>
                    </label>
                  </div>
                )}
                <label className="flex items-center gap-2 font-semibold">
                  <input
                    type="checkbox"
                    checked={editActive}
                    onChange={(e) => setEditActive(e.target.checked)}
                  />
                  <span>Activo / Visible</span>
                </label>
              </>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="ghost" size="sm" onClick={() => setEditingItem(null)}>
                Cancelar
              </Button>
              <Button size="sm" onClick={handleSaveEdit}>
                Guardar Cambios
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
