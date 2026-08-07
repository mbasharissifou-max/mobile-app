// src/shared/utils/formatters.ts
export const formatCurrency = (amount: number, currency = 'USD'): string => new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
export const formatDistance = (miles: number): string => miles < 1 ? `${(miles * 5280).toFixed(0)} ft` : `${miles.toFixed(1)} mi`;
export const formatRelativeTime = (date: Date | string): string => {
  const d = new Date(date); const now = new Date(); const diffMs = now.getTime() - d.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return 'just now'; if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60); if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24); if (diffDay === 1) return 'Yesterday';
  if (diffDay < 7) return `${diffDay}d ago`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};
export const formatPhoneNumber = (phone: string): string => {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  return phone;
};
export const getInitials = (name: string): string => name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);