import { useCallback } from 'react';
import { toastSuccess, toastError, toastInfo, toastWarning } from '../utils/toast';

export const useToast = () => {
  const success = useCallback((title: string, message?: string) => {
    toastSuccess(title, message);
  }, []);

  const error = useCallback((title: string, message?: string) => {
    toastError(title, message);
  }, []);

  const info = useCallback((title: string, message?: string) => {
    toastInfo(title, message);
  }, []);

  const warning = useCallback((title: string, message?: string) => {
    toastWarning(title, message);
  }, []);

  return { success, error, info, warning };
};