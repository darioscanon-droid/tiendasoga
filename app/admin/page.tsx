'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Users,
  Clock,
  CheckCircle,
  FileText,
  Search,
  Filter,
  Download,
  Phone,
  Mail,
  Edit,
  Trash2,
  LogOut,
  Database,
  RefreshCw,
  TrendingUp,
  Tag,
  AlertCircle,
  Power,
  Copy,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { StoredLead } from '@/lib/store/leads-store';
import { formatDate } from '@/lib/utils';
import { SERVICES_DATA } from '@/lib/data/initial-data';
import { getSupabaseBrowser } from '@/lib/supabase-browser';
import { BackendModulesPanel } from '@/components/admin/backend-modules-panel';

export default function AdminPage() {
  const router = useRouter();
  const [leads, setLeads] = useState<StoredLead[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<'supabase' | 'local-fallback' | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [activeTab, setActiveTab] = useState<'leads' | 'services' | 'backend'>('leads');
  const [selectedLead, setSelectedLead] = useState<StoredLead | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [leadToDelete, setLeadToDelete] = useState<StoredLead | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [editStatus, setEditStatus] = useState<StoredLead['status']>('NEW');
  const [editNotes, setEditNotes] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  // Live DB Services state
  const [dbServices, setDbServices] = useState<
    {
      id: string;
      slug: string;
      title: string;
      category: string;
      short_desc: string;
      base_price: number;
      duration: string | null;
      is_active: boolean;
    }[]
  >([]);
  const [editingService, setEditingService] = useState<{
    id: string;
    title: string;
    category: string;
    short_desc: string;
    base_price: string;
    duration: string;
    is_active: boolean;
  } | null>(null);

  const fetchDbServices = useCallback(async (tokenOverride?: string) => {
    const token = tokenOverride || accessToken;
    if (!token) return;
    try {
      const res = await fetch('/api/services?includeInactive=true&limit=100', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (res.ok && json.success && Array.isArray(json.data) && json.data.length > 0) {
        setDbServices(json.data);
      }
    } catch {
      // Fallback to SERVICES_DATA
    }
  }, [accessToken]);

  useEffect(() => {
    if (accessToken && activeTab === 'services') {
      fetchDbServices(accessToken);
    }
  }, [accessToken, activeTab, fetchDbServices]);

  const handleToggleCatalogService = async (id: string, currentActive: boolean) => {
    if (!accessToken) return;
    const res = await fetch(`/api/services/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ is_active: !currentActive }),
    });
    if (res.ok) {
      fetchDbServices();
    }
  };

  const handleDuplicateCatalogService = async (srv: {
    slug: string;
    title: string;
    category: string;
    short_desc: string;
    base_price: number;
    duration: string | null;
  }) => {
    if (!accessToken) return;
    const suffix = Date.now().toString().slice(-5);
    const res = await fetch('/api/services', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        slug: `${srv.slug}-copia-${suffix}`,
        title: `${srv.title} (Copia)`,
        category: srv.category,
        short_desc: srv.short_desc,
        full_desc: srv.short_desc,
        icon_name: 'ShieldCheck',
        image_url: '/images/hero-bg.jpg',
        base_price: Number(srv.base_price || 0),
        duration: srv.duration || null,
        is_active: true,
      }),
    });
    if (res.ok) {
      fetchDbServices();
    }
  };

  const handleMoveCatalogService = async (index: number, direction: 'up' | 'down') => {
    if (!accessToken || dbServices.length === 0) return;
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= dbServices.length) return;

    const reordered = [...dbServices];
    const [moved] = reordered.splice(index, 1);
    reordered.splice(targetIndex, 0, moved);
    setDbServices(reordered);

    await Promise.all([
      fetch(`/api/services/${reordered[index].id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ sort_order: index + 1 }),
      }),
      fetch(`/api/services/${reordered[targetIndex].id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ sort_order: targetIndex + 1 }),
      }),
    ]);
  };

  const handleSaveCatalogService = async () => {
    if (!accessToken || !editingService) return;
    const res = await fetch(`/api/services/${editingService.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({
        title: editingService.title,
        category: editingService.category,
        short_desc: editingService.short_desc,
        base_price: Number(editingService.base_price) || 0,
        duration: editingService.duration || null,
        is_active: editingService.is_active,
      }),
    });
    if (res.ok) {
      setEditingService(null);
      fetchDbServices();
    }
  };

  const fetchLeads = useCallback(async (tokenOverride?: string) => {
    const token = tokenOverride || accessToken;
    if (!token) return;

    setIsLoading(true);
    setApiError(null);
    try {
      const res = await fetch('/api/leads', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json();
      if (res.status === 401) {
        router.replace('/admin/login');
        return;
      }
      if (!res.ok || !json.success) {
        setApiError(json.error || 'Error al cargar solicitudes.');
        return;
      }
      setLeads(json.data);
      setDataSource(json.source || null);
      if (json.warning) {
        setApiError(`Modo respaldo local: ${json.warning}`);
      }
    } catch (err) {
      console.error('Error fetching leads:', err);
      setApiError('Error de conexión con el servidor.');
    } finally {
      setIsLoading(false);
    }
  }, [accessToken, router]);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const sb = getSupabaseBrowser();
        const { data } = await sb.auth.getSession();
        if (!data.session) {
          router.replace('/admin/login');
          return;
        }
        setAccessToken(data.session.access_token);
        setUserEmail(data.session.user.email || null);
        await fetchLeads(data.session.access_token);
      } catch (err) {
        console.error('Auth init error:', err);
        router.replace('/admin/login');
      }
    };
    initAuth();
  }, [router, fetchLeads]);

  const handleSignOut = async () => {
    try {
      const sb = getSupabaseBrowser();
      await sb.auth.signOut();
    } finally {
      router.replace('/admin/login');
    }
  };

  // Filter leads
  const filteredLeads = leads.filter((lead) => {
    const matchesSearch =
      lead.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.phone.includes(searchTerm) ||
      lead.serviceName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || lead.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Calculate KPIs
  const totalLeads = leads.length;
  const newLeads = leads.filter((l) => l.status === 'NEW').length;
  const contactedLeads = leads.filter((l) => l.status === 'CONTACTED').length;
  const quotedLeads = leads.filter((l) => l.status === 'QUOTED' || l.status === 'APPROVED').length;

  // Handle open edit
  const openEdit = (lead: StoredLead) => {
    setSelectedLead(lead);
    setEditStatus(lead.status);
    setEditNotes(lead.notes || '');
    setIsEditModalOpen(true);
  };

  // Submit status update
  const handleUpdateStatus = async () => {
    if (!selectedLead || !accessToken) return;
    setIsUpdating(true);
    setApiError(null);
    try {
      const res = await fetch(`/api/leads/${selectedLead.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          status: editStatus,
          notes: editNotes,
        }),
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setLeads((prev) =>
          prev.map((l) => (l.id === selectedLead.id ? json.data : l))
        );
        setIsEditModalOpen(false);
      } else {
        setApiError(json.error || 'No se pudo actualizar la solicitud.');
      }
    } catch (err) {
      console.error('Error updating status:', err);
      setApiError('Error de conexión al actualizar la solicitud.');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeleteLead = async () => {
    if (!leadToDelete || !accessToken) return;
    setIsDeleting(true);
    setApiError(null);
    try {
      const res = await fetch(`/api/leads/${leadToDelete.id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      const json = await res.json();
      if (res.ok && json.success) {
        setLeads((prev) => prev.filter((l) => l.id !== leadToDelete.id));
        setLeadToDelete(null);
      } else {
        setApiError(json.error || 'No se pudo eliminar la solicitud.');
      }
    } catch (err) {
      console.error('Error deleting lead:', err);
      setApiError('Error de conexión al eliminar la solicitud.');
    } finally {
      setIsDeleting(false);
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    const headers = [
      'Radicado',
      'Cliente',
      'Email',
      'Teléfono',
      'Servicio',
      'Tipo de Inmueble',
      'Área m2',
      'Estado',
      'Fecha Creación',
      'Notas Internas',
    ];

    const rows = leads.map((l) => [
      l.id,
      `"${l.fullName.replace(/"/g, '""')}"`,
      l.email,
      l.phone,
      `"${l.serviceName.replace(/"/g, '""')}"`,
      l.propertyType,
      l.estimatedAreaM2,
      l.status,
      l.createdAt,
      `"${(l.notes || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent =
      '\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `gardon_leads_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const statusBadges: Record<StoredLead['status'], { label: string; variant: 'gold' | 'warning' | 'info' | 'success' | 'default' }> = {
    NEW: { label: 'Nuevo (Sin Contactar)', variant: 'gold' },
    CONTACTED: { label: 'En Contacto', variant: 'info' },
    IN_REVIEW: { label: 'En Revisión Técnica', variant: 'warning' },
    QUOTED: { label: 'Propuesta Enviada', variant: 'info' },
    APPROVED: { label: 'Aprobado / En Obra', variant: 'success' },
    CLOSED: { label: 'Cerrado / Descartado', variant: 'default' },
  };

  return (
    <div className="space-y-8">
      {/* Top Banner & Refresh */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-dark font-display">
            Tablero de Control Comercial
          </h1>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            <p className="text-sm text-gray-500">
              Gestión en tiempo real de leads, cotizaciones y catálogo TIENDA SOGA.
            </p>
            {dataSource && (
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                  dataSource === 'supabase'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-amber-50 text-amber-800 border border-amber-200'
                }`}
              >
                <Database className="w-3 h-3" />
                {dataSource === 'supabase' ? 'Supabase PostgreSQL' : 'Respaldo Local'}
              </span>
            )}
            {userEmail && (
              <span className="text-xs text-gray-400">• {userEmail}</span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => fetchLeads()}
            disabled={isLoading}
            className="gap-2 bg-white"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            <span>Actualizar</span>
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={handleExportCSV}
            className="gap-2 shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Exportar CSV</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleSignOut}
            className="gap-2 bg-white text-red-600 border-red-200 hover:bg-red-50"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Cerrar Sesión</span>
          </Button>
        </div>
      </div>

      {apiError && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{apiError}</span>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card className="p-6 bg-white border border-gray-100 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
              Total Solicitudes
            </span>
            <span className="text-3xl font-black text-brand-dark font-display mt-1 block">
              {totalLeads}
            </span>
            <span className="text-[11px] text-gray-500 mt-1 block flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-brand-leaf" />
              100% registradas en sistema
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-forest flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </Card>

        <Card className="p-6 bg-white border border-amber-200 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block">
              Nuevas (Prioridad)
            </span>
            <span className="text-3xl font-black text-amber-700 font-display mt-1 block">
              {newLeads}
            </span>
            <span className="text-[11px] text-amber-800 mt-1 block">
              Requieren respuesta en &lt; 24h
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
            <Clock className="w-6 h-6" />
          </div>
        </Card>

        <Card className="p-6 bg-white border border-sky-200 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-sky-800 uppercase tracking-wider block">
              En Contacto / Visita
            </span>
            <span className="text-3xl font-black text-sky-700 font-display mt-1 block">
              {contactedLeads}
            </span>
            <span className="text-[11px] text-sky-800 mt-1 block">
              Visitas programadas
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center">
            <Phone className="w-6 h-6" />
          </div>
        </Card>

        <Card className="p-6 bg-white border border-emerald-200 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider block">
              Propuestas & Obras
            </span>
            <span className="text-3xl font-black text-emerald-700 font-display mt-1 block">
              {quotedLeads}
            </span>
            <span className="text-[11px] text-emerald-800 mt-1 block">
              En fase de cierre comercial
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
            <CheckCircle className="w-6 h-6" />
          </div>
        </Card>
      </div>

      {/* Tabs Switcher */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('leads')}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'leads'
              ? 'border-brand-forest text-brand-forest'
              : 'border-transparent text-gray-500 hover:text-brand-dark'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Gestión de Solicitudes ({totalLeads})</span>
        </button>
        <button
          onClick={() => setActiveTab('services')}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'services'
              ? 'border-brand-forest text-brand-forest'
              : 'border-transparent text-gray-500 hover:text-brand-dark'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>Catálogo de Servicios Activos ({SERVICES_DATA.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('backend')}
          className={`py-3 px-6 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'backend'
              ? 'border-brand-forest text-brand-forest'
              : 'border-transparent text-gray-500 hover:text-brand-dark'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Productos, Categorías, Clientes y Config (BD)</span>
        </button>
      </div>

      {/* TAB 1: LEADS MANAGEMENT */}
      {activeTab === 'leads' && (
        <div className="space-y-4">
          {/* Filters & Search Bar */}
          <div className="bg-white p-4 rounded-2xl border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar por cliente, correo o servicio..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-2 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-emerald"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
              <span className="text-xs text-gray-500 font-semibold shrink-0">Filtrar:</span>
              {[
                { id: 'ALL', label: 'Todos' },
                { id: 'NEW', label: 'Nuevos' },
                { id: 'CONTACTED', label: 'Contactados' },
                { id: 'QUOTED', label: 'Cotizados' },
                { id: 'APPROVED', label: 'Aprobados' },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setStatusFilter(f.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    statusFilter === f.id
                      ? 'bg-brand-forest text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-500 uppercase tracking-wider font-semibold">
                  <tr>
                    <th className="py-3.5 px-4">Radicado / Cliente</th>
                    <th className="py-3.5 px-4">Contacto Directo</th>
                    <th className="py-3.5 px-4">Servicio & Área</th>
                    <th className="py-3.5 px-4">Fecha Radicación</th>
                    <th className="py-3.5 px-4">Estado</th>
                    <th className="py-3.5 px-4 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {filteredLeads.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-12 text-center text-gray-400">
                        No se encontraron solicitudes con los filtros aplicados.
                      </td>
                    </tr>
                  ) : (
                    filteredLeads.map((lead) => {
                      const badgeInfo = statusBadges[lead.status] || {
                        label: lead.status,
                        variant: 'default',
                      };
                      return (
                        <tr key={lead.id} className="hover:bg-gray-50/80 transition-colors">
                          <td className="py-3.5 px-4">
                            <span className="font-mono text-[10px] text-gray-400 block">
                              {lead.id}
                            </span>
                            <span className="font-bold text-gray-900 block text-sm">
                              {lead.fullName}
                            </span>
                            {lead.address && (
                              <span className="text-[11px] text-gray-600 block">
                                Dir: {lead.address}
                              </span>
                            )}
                          </td>

                          <td className="py-3.5 px-4 space-y-0.5">
                            <a
                              href={`tel:${lead.phone}`}
                              className="flex items-center gap-1.5 text-brand-forest font-semibold hover:underline"
                            >
                              <Phone className="w-3 h-3 text-brand-leaf" />
                              <span>{lead.phone}</span>
                            </a>
                            <a
                              href={`mailto:${lead.email}`}
                              className="flex items-center gap-1.5 text-gray-500 hover:text-gray-800"
                            >
                              <Mail className="w-3 h-3" />
                              <span>{lead.email}</span>
                            </a>
                          </td>

                          <td className="py-3.5 px-4">
                            <span className="font-semibold text-gray-900 block">
                              {lead.serviceName}
                            </span>
                            <span className="text-[11px] text-gray-500">
                              Área: <strong>{lead.estimatedAreaM2} m²</strong>
                            </span>
                          </td>

                          <td className="py-3.5 px-4 text-gray-500 whitespace-nowrap">
                            {formatDate(lead.createdAt)}
                          </td>

                          <td className="py-3.5 px-4">
                            <Badge variant={badgeInfo.variant}>
                              {badgeInfo.label}
                            </Badge>
                          </td>

                          <td className="py-3.5 px-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => openEdit(lead)}
                                className="px-3 py-1.5 rounded-lg bg-gray-100 hover:bg-brand-forest hover:text-white text-gray-700 text-xs font-semibold transition-colors flex items-center gap-1"
                              >
                                <Edit className="w-3.5 h-3.5" />
                                <span>Gestionar</span>
                              </button>
                              <button
                                onClick={() => setLeadToDelete(lead)}
                                aria-label={`Eliminar solicitud ${lead.id}`}
                                className="p-1.5 rounded-lg bg-red-50 hover:bg-red-600 hover:text-white text-red-600 text-xs font-semibold transition-colors flex items-center"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SERVICES MANAGEMENT */}
      {activeTab === 'services' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(dbServices.length > 0
            ? dbServices
            : SERVICES_DATA.map((s) => ({
                id: s.id,
                slug: s.slug,
                title: s.title,
                category: s.category,
                short_desc: s.shortDesc,
                base_price: s.basePrice,
                duration: s.duration || null,
                is_active: true,
              }))
          ).map((srv, srvIdx) => (
            <Card key={srv.id} className="p-6 bg-white border border-gray-200 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3 gap-2">
                  <Badge variant={srv.is_active ? 'success' : 'default'}>
                    {srv.is_active ? 'Servicio Activo' : 'Inactivo'}
                  </Badge>
                  <div className="flex items-center gap-1.5">
                    {dbServices.length > 0 && (
                      <>
                        <button
                          onClick={() => handleMoveCatalogService(srvIdx, 'up')}
                          disabled={srvIdx === 0}
                          className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 disabled:opacity-30"
                          title="Mover arriba"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleMoveCatalogService(srvIdx, 'down')}
                          disabled={srvIdx === dbServices.length - 1}
                          className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 disabled:opacity-30"
                          title="Mover abajo"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </>
                    )}
                    <button
                      onClick={() =>
                        setEditingService({
                          id: srv.id,
                          title: srv.title,
                          category: srv.category,
                          short_desc: srv.short_desc,
                          base_price: String(srv.base_price || 0),
                          duration: srv.duration || '',
                          is_active: srv.is_active,
                        })
                      }
                      className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700"
                      title="Editar servicio"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDuplicateCatalogService(srv)}
                      className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700"
                      title="Duplicar servicio"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleToggleCatalogService(srv.id, srv.is_active)}
                      className={`p-1.5 rounded-lg border ${
                        srv.is_active
                          ? 'border-amber-200 hover:bg-amber-50 text-amber-700'
                          : 'border-emerald-200 hover:bg-emerald-50 text-emerald-700'
                      }`}
                      title={srv.is_active ? 'Desactivar servicio' : 'Activar servicio'}
                    >
                      <Power className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={async () => {
                        if (!accessToken) return;
                        if (!confirm(`¿Quitar "${srv.title}" del catálogo?`)) return;
                        const res = await fetch(`/api/services?id=${encodeURIComponent(srv.id)}`, {
                          method: 'DELETE',
                          headers: { Authorization: `Bearer ${accessToken}` },
                        });
                        if (res.ok) {
                          fetchDbServices();
                        }
                      }}
                      className="p-1.5 rounded-lg border border-red-200 hover:bg-red-50 text-red-600"
                      title="Quitar servicio"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-brand-dark mb-1 font-display">
                  {srv.title}
                </h3>
                <p className="text-xs text-gray-500 mb-4">{srv.short_desc}</p>
                <div className="text-xs space-y-1 text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <p><strong>Categoría:</strong> {srv.category}</p>
                  <p><strong>Tarifa Base:</strong> ${Number(srv.base_price || 0).toLocaleString('es-CO')} COP</p>
                  <p><strong>Duración Estimada:</strong> {srv.duration || 'Según alcance'}</p>
                </div>
              </div>
              <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                <span className={srv.is_active ? 'text-emerald-700 font-semibold' : 'text-gray-400 font-semibold'}>
                  {srv.is_active ? '✓ Visible en portal público' : 'Oculto en portal público'}
                </span>
                <span className="text-gray-400 font-mono">{srv.id}</span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Tab Content 3: Módulos Backend Supabase */}
      {activeTab === 'backend' && <BackendModulesPanel accessToken={accessToken} />}

      {/* Edit Service Modal */}
      {editingService && (
        <Modal
          isOpen={Boolean(editingService)}
          onClose={() => setEditingService(null)}
          title={`Editar Servicio: ${editingService.title}`}
          maxWidth="md"
        >
          <div className="space-y-4 text-xs">
            <div>
              <label className="font-bold text-gray-700 block mb-1">Título</label>
              <input
                value={editingService.title}
                onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-gray-700 block mb-1">Categoría</label>
                <input
                  value={editingService.category}
                  onChange={(e) => setEditingService({ ...editingService, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200"
                />
              </div>
              <div>
                <label className="font-bold text-gray-700 block mb-1">Tarifa Base (COP)</label>
                <input
                  type="number"
                  value={editingService.base_price}
                  onChange={(e) => setEditingService({ ...editingService, base_price: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200"
                />
              </div>
            </div>
            <div>
              <label className="font-bold text-gray-700 block mb-1">Duración Estimada</label>
              <input
                value={editingService.duration}
                onChange={(e) => setEditingService({ ...editingService, duration: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200"
              />
            </div>
            <div>
              <label className="font-bold text-gray-700 block mb-1">Descripción corta</label>
              <textarea
                rows={3}
                value={editingService.short_desc}
                onChange={(e) => setEditingService({ ...editingService, short_desc: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200"
              />
            </div>
            <label className="flex items-center gap-2 font-semibold">
              <input
                type="checkbox"
                checked={editingService.is_active}
                onChange={(e) => setEditingService({ ...editingService, is_active: e.target.checked })}
              />
              <span>Servicio Activo</span>
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="ghost" size="sm" onClick={() => setEditingService(null)}>
                Cancelar
              </Button>
              <Button size="sm" onClick={handleSaveCatalogService}>
                Guardar Cambios
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Edit / Manage Lead Modal */}
      {selectedLead && (
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          title={`Expediente: ${selectedLead.fullName}`}
          description={`Radicado ${selectedLead.id} • Recibido el ${formatDate(selectedLead.createdAt)}`}
          maxWidth="lg"
        >
          <div className="space-y-5">
            {/* Lead Brief */}
            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 text-xs space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <p><strong>Teléfono:</strong> {selectedLead.phone}</p>
                <p><strong>Correo:</strong> {selectedLead.email}</p>
                <p><strong>Servicio:</strong> {selectedLead.serviceName}</p>
                {selectedLead.address && (
                  <p className="col-span-2"><strong>Dirección:</strong> {selectedLead.address}</p>
                )}
              </div>
              <div className="pt-2 border-t border-gray-200">
                <strong className="block text-gray-700 mb-1">Mensaje del Cliente:</strong>
                <p className="italic text-gray-600 bg-white p-2.5 rounded-lg border border-gray-100">
                  &ldquo;{selectedLead.message}&rdquo;
                </p>
              </div>
            </div>

            {/* Change Status */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Actualizar Estado de la Solicitud
              </label>
              <select
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value as StoredLead['status'])}
                className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2 text-xs font-semibold text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-emerald"
              >
                <option value="NEW">Nuevo (Sin Contactar)</option>
                <option value="CONTACTED">En Contacto con el Cliente</option>
                <option value="IN_REVIEW">En Revisión Técnica / Visita Programada</option>
                <option value="QUOTED">Cotización Enviada</option>
                <option value="APPROVED">Aprobado / En Ejecución de Obra</option>
                <option value="CLOSED">Cerrado / No Interesado</option>
              </select>
            </div>

            {/* Internal Notes */}
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                Bitácora y Notas Técnicas Internas
              </label>
              <textarea
                rows={3}
                placeholder="Ej. Se llamó a las 11:30 am. Requiere visita el día jueves. Interesado en riego con paneles solares..."
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-xl px-3.5 py-2 text-xs text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-emerald"
              />
            </div>

            {/* Buttons */}
            <div className="pt-3 flex items-center justify-end gap-3 border-t border-gray-100">
              <Button
                variant="outline"
                size="md"
                onClick={() => setIsEditModalOpen(false)}
              >
                Cancelar
              </Button>
              <Button
                variant="primary"
                size="md"
                isLoading={isUpdating}
                onClick={handleUpdateStatus}
                className="gap-2 font-bold"
              >
                <span>Guardar Cambios</span>
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Delete Confirmation Modal */}
      {leadToDelete && (
        <Modal
          isOpen={Boolean(leadToDelete)}
          onClose={() => setLeadToDelete(null)}
          title="Confirmar Eliminación"
          description={`¿Desea eliminar permanentemente la solicitud de ${leadToDelete.fullName} (${leadToDelete.id})?`}
          maxWidth="md"
        >
          <div className="space-y-4">
            <p className="text-xs text-gray-600">
              Esta acción eliminará el registro de la base de datos y no se puede deshacer.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <Button variant="outline" size="md" onClick={() => setLeadToDelete(null)}>
                Cancelar
              </Button>
              <Button
                variant="primary"
                size="md"
                isLoading={isDeleting}
                onClick={handleDeleteLead}
                className="bg-red-600 hover:bg-red-700 text-white font-bold"
              >
                Eliminar Solicitud
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
