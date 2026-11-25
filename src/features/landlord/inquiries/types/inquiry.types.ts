export type InquiryStatus = 'new' | 'accepted' | 'rejected';

export interface Inquiry {
  id: string;
  militaryName: string;
  militaryRank: string;
  militaryInitials: string;
  propertyId: string;
  propertyName: string;
  moveInDate: string;
  budgetMin: number;
  budgetMax: number;
  familySize: number;
  message: string;
  phone?: string;
  withdrawn?: boolean;
  status: InquiryStatus;
  conversationId: string;
  submittedAt: string;
}