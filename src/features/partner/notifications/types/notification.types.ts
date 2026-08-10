export interface PartnerNotification { id: string; title: string; description: string; timestamp: string; isRead: boolean; type: 'report' | 'event' | 'job' | 'resource' | 'message'; }
