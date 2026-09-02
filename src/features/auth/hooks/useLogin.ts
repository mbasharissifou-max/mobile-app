import { useState } from 'react';
import { router } from 'expo-router';
import { useLoginMutation } from '../services/authApi';
import { useToast } from '../../../shared/hooks/useToast';
import { useAuth } from '../../../shared/context/AuthContext';
import { ROUTES } from '../../../constants/routes';
import { UserRole } from '../../../constants/enums';
import { validateEmail } from '../../../shared/utils/validation';

export const useLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const toast = useToast();
  const { login } = useAuth();
  const [loginMutation, { isLoading }] = useLoginMutation();

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) { toast.error('Missing Fields', 'Please enter your email and password.'); return; }
    if (!validateEmail(email)) { toast.error('Invalid Email', 'Please enter a valid email address.'); return; }

    try {
      const result = await loginMutation({ email, password, rememberMe }).unwrap();
      await login(result.user, result.accessToken, result.refreshToken);
      toast.success(result.message);

      // The backend tells us whether role-selection / profile-completion
      // still needs to happen before the user can reach their home screen.
      if (!result.profileComplete) {
        if (!result.user.role) {
          router.replace(ROUTES.AUTH.ROLE_SELECTION);
        } else {
          // Role is set but the role-specific profile step wasn't
          // finished — route back into that flow.
          switch (result.user.role) {
            case UserRole.MILITARY:
              router.replace(ROUTES.AUTH.LOCATION_INFO);
              break;
            case UserRole.LANDLORD:
              router.replace(ROUTES.AUTH.LANDLORD_VERIFICATION);
              break;
            case UserRole.PARTNER:
              router.replace(ROUTES.AUTH.PARTNER_SETUP);
              break;
          }
        }
        return;
      }

      switch (result.user.role) {
        case UserRole.MILITARY: router.replace(ROUTES.MILITARY.HOME); break;
        case UserRole.LANDLORD: router.replace(ROUTES.LANDLORD.HOME); break;
        case UserRole.PARTNER: router.replace(ROUTES.PARTNER.HOME); break;
        default: toast.error('Error', 'Unknown user role. Please contact support.');
      }
    } catch (error) {
      const message =
        error && typeof error === 'object' && 'message' in error
          ? String((error as { message?: unknown }).message)
          : 'Login failed.';
      toast.error(message);
    }
  };

  return { email, setEmail, password, setPassword, rememberMe, setRememberMe, isLoading, handleLogin };
};