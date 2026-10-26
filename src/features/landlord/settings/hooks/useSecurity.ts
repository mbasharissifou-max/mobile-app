// src/features/landlord/settings/hooks/useSecurity.ts
//
// Security screen logic is shared by every role: change password + delete
// account against the real API. One implementation, so the roles can never
// drift apart (the old landlord copy only showed fake toasts).
export { useSecurity } from '@/features/partner/settings/hooks/useSecurity';
