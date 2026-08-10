import { PartnerNotification } from '../types/notification.types';
export const MOCK_PARTNER_NOTIFICATIONS: PartnerNotification[] = [
  { id: 'pn1', title: 'New Report', description: 'Rodriguez Family submitted a housing report', timestamp: '2 min ago', isRead: false, type: 'report' },
  { id: 'pn2', title: 'Event Published', description: 'PCS Orientation event is now live', timestamp: '1 hr ago', isRead: false, type: 'event' },
  { id: 'pn3', title: 'Job Approved', description: 'Spouse Employment Coordinator listing approved', timestamp: '3 hrs ago', isRead: true, type: 'job' },
  { id: 'pn4', title: 'New Resource', description: 'JAG Legal Services resource added', timestamp: '5 hrs ago', isRead: true, type: 'resource' },
  { id: 'pn5', title: 'New Message', description: 'Williams, Sarah sent you a message', timestamp: '1d ago', isRead: true, type: 'message' },
];
