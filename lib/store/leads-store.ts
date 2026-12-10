import fs from 'fs';
import path from 'path';

export interface StoredLead {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  serviceId: string;
  serviceName: string;
  address?: string;
  propertyType?: string;
  estimatedAreaM2?: number;
  message: string;
  status: 'NEW' | 'CONTACTED' | 'IN_REVIEW' | 'QUOTED' | 'APPROVED' | 'CLOSED';
  notes?: string;
  privacyAccepted: boolean;
  ipAddress?: string;
  createdAt: string;
  updatedAt: string;
}

const dataDir = path.join(process.cwd(), 'data');
const leadsFilePath = path.join(dataDir, 'leads.json');

// Ensure data folder exists
function ensureFile() {
  try {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    if (!fs.existsSync(leadsFilePath)) {
      const initialLeads: StoredLead[] = [
        {
          id: 'lead-1',
          fullName: 'Juan Camilo Osorio',
          email: 'jcosorio@inversiones.com',
          phone: '+57 312 456 7890',
          serviceId: 'srv-1',
          serviceName: 'Diseño de Paisajismo & Modelado 3D',
          propertyType: 'residential',
          estimatedAreaM2: 280,
          message: 'Deseamos remodelar el área de piscina y crear un jardín japonés perimetral en nuestra casa de campo.',
          status: 'NEW',
          notes: 'Cliente de alto perfil. Prefiere contacto por WhatsApp en las mañanas.',
          privacyAccepted: true,
          ipAddress: '127.0.0.1',
          createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
        },
        {
          id: 'lead-2',
          fullName: 'Carolina Herrera V.',
          email: 'carolina.herrera@techpark.co',
          phone: '+57 301 987 6543',
          serviceId: 'srv-3',
          serviceName: 'Sistemas de Riego Automatizado e IoT',
          propertyType: 'commercial',
          estimatedAreaM2: 1200,
          message: 'Requerimos modernizar el riego del campus empresarial con sensores de lluvia para certificar ahorro hídrico.',
          status: 'CONTACTED',
          notes: 'Se envió catálogo técnico y se agendó visita de inspección para el viernes.',
          privacyAccepted: true,
          ipAddress: '127.0.0.1',
          createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 20).toISOString(),
        },
        {
          id: 'lead-3',
          fullName: 'Esteban Morales Gómez',
          email: 'esteban.morales@urbanismo.com',
          phone: '+57 320 112 3344',
          serviceId: 'srv-6',
          serviceName: 'Techos Verdes & Muros Vivos Urbanos',
          propertyType: 'commercial',
          estimatedAreaM2: 150,
          message: 'Cotización para jardín vertical interior en lobby corporativo de 8 metros de altura.',
          status: 'QUOTED',
          notes: 'Cotización #GARDON-2026-089 enviada por $24.500.000 COP.',
          privacyAccepted: true,
          ipAddress: '127.0.0.1',
          createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
          updatedAt: new Date(Date.now() - 3600000 * 12).toISOString(),
        },
      ];
      fs.writeFileSync(leadsFilePath, JSON.stringify(initialLeads, null, 2), 'utf-8');
    }
  } catch (err) {
    console.error('Error ensuring leads file:', err);
  }
}

export function getAllLeads(): StoredLead[] {
  ensureFile();
  try {
    const data = fs.readFileSync(leadsFilePath, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading leads:', err);
    return [];
  }
}

export function addLead(lead: Omit<StoredLead, 'id' | 'createdAt' | 'updatedAt'>): StoredLead {
  ensureFile();
  const leads = getAllLeads();
  const newLead: StoredLead = {
    ...lead,
    id: `lead-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  leads.unshift(newLead);
  try {
    fs.writeFileSync(leadsFilePath, JSON.stringify(leads, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error saving lead:', err);
  }
  return newLead;
}

export function updateLeadStatus(id: string, status: StoredLead['status'], notes?: string): StoredLead | null {
  ensureFile();
  const leads = getAllLeads();
  const index = leads.findIndex((l) => l.id === id);
  if (index === -1) return null;

  leads[index].status = status;
  if (notes !== undefined) {
    leads[index].notes = notes;
  }
  leads[index].updatedAt = new Date().toISOString();

  try {
    fs.writeFileSync(leadsFilePath, JSON.stringify(leads, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error updating lead:', err);
  }
  return leads[index];
}

export function deleteLead(id: string): boolean {
  ensureFile();
  const leads = getAllLeads();
  const filtered = leads.filter((l) => l.id !== id);
  if (filtered.length === leads.length) return false;
  try {
    fs.writeFileSync(leadsFilePath, JSON.stringify(filtered, null, 2), 'utf-8');
    return true;
  } catch (err) {
    console.error('Error deleting lead:', err);
    return false;
  }
}
