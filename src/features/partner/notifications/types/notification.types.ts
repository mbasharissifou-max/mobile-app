export interface PartnerNotification {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  type: 'report' | 'event' | 'job' | 'resource' | 'message';
  /** Screen that holds the thing this is about (null = nothing to open). */
  route: string | null;
}
