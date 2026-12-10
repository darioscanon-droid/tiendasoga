export type LeadStatus = 'NEW' | 'CONTACTED' | 'IN_REVIEW' | 'QUOTED' | 'APPROVED' | 'CLOSED';

export interface LeadEntity {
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
  status: LeadStatus;
  notes?: string;
  privacyAccepted: boolean;
  ipAddress?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ILeadRepository {
  getAll(): Promise<LeadEntity[]>;
  findById(id: string): Promise<LeadEntity | null>;
  create(data: Omit<LeadEntity, 'id' | 'createdAt' | 'updatedAt'>): Promise<LeadEntity>;
  updateStatus(id: string, status: LeadStatus, notes?: string): Promise<LeadEntity | null>;
}
