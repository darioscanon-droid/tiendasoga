'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Package,
  FolderTree,
  Users,
  FileSpreadsheet,
  MessageSquare,
  Shield,
  Activity,
  Plus,
  RefreshCw,
  Upload,
} from 'lucide-react';

type SubModule =
  | 'products'
  | 'categories'
  | 'customers'
  | 'quotations'
  | 'messages'
  | 'users'
  | 'logs';

interface Props {
  accessToken: string | null;
}

export function BackendModulesPanel({ accessToken }: Props) {
  const [subModule, setSubModule] = useState<SubModule>('products');
  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  // Quick-create form state
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [secondary, setSecondary] = useState('');
  const [priceOrDoc, setPriceOrDoc] = useState('');
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState('/images/lampara-solar-1.jpg');

  const endpointMap: Record<SubModule, string> = {
    products: '/api/products?includeInactive=true',
    categories: '/api/categories?includeInactive=true',
    customers: '/api/customers',
    quotations: '/api/quotations',
    messages: '/api/contact',
    users: '/api/auth/users',
    logs: '/api/activity-logs',
  };

  const loadData = useCallback(async () => {
    if (!accessToken) return;
    setLoading(true);
    setFeedback(null);
    try {
      const res = await fetch(endpointMap[subModule], {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setFeedback(json.error || 'No se pudo consultar el módulo en Supabase.');
        setItems([]);
      } else {
        setItems(Array.isArray(json.data) ? json.data : []);
      }
    } catch {
      setFeedback('Error de conexión con el servidor.');
    } finally {
      setLoading(false);
    }
  }, [accessToken, subModule]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !accessToken) return;
    setUploading(true);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', subModule === 'categories' ? 'categories' : 'products');
      const res = await fetch('/api/storage/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}` },
        body: fd,
      });
      const json = await res.json();
      if (res.ok && json.success && json.data?.publicUrl) {
        setUploadedUrl(json.data.publicUrl);
        setFeedback('Imagen cargada en Supabase Storage.');
      } else {
        setFeedback(json.error || 'No se pudo cargar la imagen.');
      }
    } catch {
      setFeedback('Error subiendo la imagen.');
    } finally {
      setUploading(false);
    }
  };

  const handleQuickCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accessToken) return;
    setFeedback(null);

    let url = '';
    let payload: Record<string, unknown> = {};

    if (subModule === 'categories') {
      url = '/api/categories';
      payload = {
        name: title,
        slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        description: secondary,
        image_url: uploadedUrl,
      };
    } else if (subModule === 'products') {
      url = '/api/products';
      payload = {
        title,
        slug: slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        category: secondary || 'Energía Solar',
        short_desc: secondary || title,
        full_desc: `${title} - Catálogo oficial Tienda SOGA`,
        image_url: uploadedUrl,
        base_price: Number(priceOrDoc) || 0,
        stock: 10,
      };
    } else if (subModule === 'customers') {
      url = '/api/customers';
      payload = {
        full_name: title,
        email: slug,
        phone: secondary,
        document_number: priceOrDoc,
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
        setTitle('');
        setSlug('');
        setSecondary('');
        setPriceOrDoc('');
        setFeedback('Registro guardado correctamente en Supabase.');
        loadData();
      }
    } catch {
      setFeedback('Error al enviar datos.');
    }
  };

  const handleUpdateUserRole = async (userId: string, role: string) => {
    if (!accessToken) return;
    const res = await fetch('/api/auth/users', {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      body: JSON.stringify({ userId, role }),
    });
    const json = await res.json();
    if (res.ok && json.success) {
      setFeedback('Rol actualizado correctamente.');
      loadData();
    } else {
      setFeedback(json.error || 'No se pudo actualizar el rol.');
    }
  };

  const subTabs: { id: SubModule; label: string; icon: React.ReactNode }[] = [
    { id: 'products', label: 'Productos', icon: <Package className="w-4 h-4" /> },
    { id: 'categories', label: 'Categorías', icon: <FolderTree className="w-4 h-4" /> },
    { id: 'customers', label: 'Clientes', icon: <Users className="w-4 h-4" /> },
    { id: 'quotations', label: 'Cotizaciones', icon: <FileSpreadsheet className="w-4 h-4" /> },
    { id: 'messages', label: 'Mensajes', icon: <MessageSquare className="w-4 h-4" /> },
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
              onClick={() => setSubModule(t.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all ${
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

        <Button variant="outline" size="sm" onClick={loadData} disabled={loading} className="gap-1.5 bg-white">
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Recargar</span>
        </Button>
      </div>

      {feedback && (
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 font-medium">
          {feedback}
        </div>
      )}

      {(subModule === 'products' || subModule === 'categories' || subModule === 'customers') && (
        <Card className="p-5 bg-white border border-gray-200">
          <form onSubmit={handleQuickCreate} className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
            <div>
              <label className="text-[11px] font-bold text-gray-600 block mb-1">
                {subModule === 'customers' ? 'Nombre completo' : 'Nombre / Título'}
              </label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs"
                placeholder={subModule === 'customers' ? 'Empresa o Cliente' : 'Ej: Lámpara ESL-96'}
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-600 block mb-1">
                {subModule === 'customers' ? 'Correo electrónico' : 'Slug URL'}
              </label>
              <input
                required={subModule === 'customers'}
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs"
                placeholder={subModule === 'customers' ? 'correo@empresa.com' : 'lampara-esl-96'}
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-600 block mb-1">
                {subModule === 'customers' ? 'Teléfono' : 'Categoría / Descripción'}
              </label>
              <input
                value={secondary}
                onChange={(e) => setSecondary(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs"
                placeholder={subModule === 'customers' ? '+57 300...' : 'Línea Solar'}
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-gray-600 block mb-1">
                {subModule === 'customers' ? 'NIT / Documento' : 'Precio Base (COP)'}
              </label>
              <input
                value={priceOrDoc}
                onChange={(e) => setPriceOrDoc(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs"
                placeholder={subModule === 'customers' ? '900123456-1' : '0'}
              />
            </div>
            <div className="flex gap-2">
              {subModule !== 'customers' && (
                <label className="cursor-pointer px-3 py-2 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 flex items-center gap-1">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{uploading ? '...' : 'Foto'}</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleUploadImage} />
                </label>
              )}
              <Button type="submit" size="sm" className="gap-1 flex-1">
                <Plus className="w-3.5 h-3.5" />
                <span>Guardar</span>
              </Button>
            </div>
          </form>
        </Card>
      )}

      <Card className="p-0 overflow-hidden border border-gray-200 bg-white">
        {loading ? (
          <div className="p-8 text-center text-xs text-gray-500">Consultando Supabase...</div>
        ) : items.length === 0 ? (
          <div className="p-8 text-center text-xs text-gray-500">
            No hay registros en este módulo o la migración SQL aún no se ha ejecutado en Supabase.
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {items.map((item, idx) => (
              <div key={String(item.id || idx)} className="p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <p className="font-bold text-brand-dark">
                    {String(
                      item.title ||
                        item.name ||
                        item.full_name ||
                        item.quote_number ||
                        item.email ||
                        item.action ||
                        item.id
                    )}
                  </p>
                  <p className="text-gray-500">
                    {String(
                      item.slug ||
                        item.email ||
                        item.subject ||
                        item.entity_type ||
                        item.status ||
                        ''
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {subModule === 'users' && typeof item.id === 'string' ? (
                    <select
                      value={String(item.role || 'viewer')}
                      onChange={(e) => handleUpdateUserRole(String(item.id), e.target.value)}
                      className="px-2.5 py-1 rounded-lg border border-gray-200 text-xs font-semibold"
                    >
                      <option value="admin">admin</option>
                      <option value="editor">editor</option>
                      <option value="client">client</option>
                      <option value="viewer">viewer</option>
                    </select>
                  ) : (
                    <Badge variant="info">
                      {String(item.status || (item.is_active === false ? 'INACTIVO' : 'ACTIVO'))}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
