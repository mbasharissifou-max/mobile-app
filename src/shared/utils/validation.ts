// src/shared/utils/validation.ts
export const validateEmail = (email: string): boolean => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
export const validatePassword = (password: string): boolean => password.length >= 8;
export const validatePhone = (phone: string): boolean => /^\+?[\d\s\-()]{7,15}$/.test(phone.trim());
export const validateRequired = (value: string): boolean => value.trim().length > 0;