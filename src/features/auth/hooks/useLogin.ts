import { useState } from 'react';
import { router } from 'expo-router';
import { authService } from '../services/authService';
import { useToast } from '../../../shared/hooks/useToast';
import { useAuth } from '../../../shared/context/AuthContext';
import { ROUTES } from '../../../constants/routes';
import { UserRole } from '../../../constants/enums';
import { validateEmail } from '../../../shared/utils/validation';
import { User } from '../../../types';

export const useLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false); // <-- ADDED THIS STATE
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();
  const { login } = useAuth();

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) { toast.error('Missing Fields', 'Please enter your email and password.'); return; }
    if (!validateEmail(email)) { toast.error('Invalid Email', 'Please enter a valid email address.'); return; }
    setIsLoading(true);
    try {
      const response = await authService.login(email, password);
      if (response.success && response.user && response.token) {
        await login(response.user as User, response.token);
        switch (response.user.role) {
          case UserRole.MILITARY_FAMILY: router.replace(ROUTES.MILITARY.HOME); break;
          case UserRole.LANDLORD: toast.info('Coming Soon', 'Landlord dashboard is under development.'); break;
          case UserRole.BASE_PARTNER: toast.info('Coming Soon', 'Base Partner dashboard is under development.'); break;
          default: toast.error('Error', 'Unknown user role. Please contact support.');
        }
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Login failed.';
      toast.error('Login Failed', message);
    } finally { setIsLoading(false); }
  };
  
  // Return rememberMe and setRememberMe
  return { email, setEmail, password, setPassword, rememberMe, setRememberMe, isLoading, handleLogin };
};