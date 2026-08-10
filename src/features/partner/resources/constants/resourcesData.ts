import { PartnerResource } from '../types/resource.types';

export const MOCK_RESOURCES: PartnerResource[] = [
  { id: 'res-1', title: 'JAG Legal Services', category: 'Legal', description: 'Free legal assistance for active duty and families', contactEmail: 'jag@fortliberty.mil', phone: '(910) 396-1133', url: 'https://jag.army.mil', isPublished: true, viewCount: 234, createdAt: '2024-01-10' },
  { id: 'res-2', title: 'Military OneSource', category: 'Family Support', description: '24/7 comprehensive support for military life', contactEmail: 'support@militaryonesource.mil', phone: '1-800-342-9647', url: 'https://militaryonesource.mil', isPublished: true, viewCount: 456, createdAt: '2024-01-15' },
  { id: 'res-3', title: 'EFMP Family Support', category: 'Medical', description: 'Exceptional Family Member Program resources', contactEmail: 'efmp@fortliberty.mil', phone: '(910) 396-5584', url: '', isPublished: true, viewCount: 123, createdAt: '2024-02-01' },
  { id: 'res-4', title: 'Housing Office Guide', category: 'Housing', description: 'On-post and off-post housing information', contactEmail: 'housing@fortliberty.mil', phone: '(910) 396-2600', url: '', isPublished: false, viewCount: 89, createdAt: '2024-02-15' },
];

export const RESOURCE_CATEGORIES = ['All', 'Legal', 'Family Support', 'Medical', 'Housing', 'Employment', 'Education'];