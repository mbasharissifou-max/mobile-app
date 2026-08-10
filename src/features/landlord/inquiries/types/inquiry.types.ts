export type InquiryStatus = 'new' | 'accepted' | 'rejected';

export interface Inquiry {
  id: string;
  tenantName: string;
  tenantRank: string;
  tenantInitials: string;
  propertyId: string;
  propertyName: string;
  moveInDate: string;
  budgetMin: number;
  budgetMax: number;
  familySize: number;
  message: string;
  status: InquiryStatus;
  conversationId: string;
  submittedAt: string;
}