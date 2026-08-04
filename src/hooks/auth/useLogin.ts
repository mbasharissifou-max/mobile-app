import { useState } from 'react';
import { router } from 'expo-router';
import { authService } from '@src/services/authService';
import { validateEmail, validatePassword } from '@src/utils/validation';
import { useToast } from '../useToast';

export const useLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error('Missing Fields', 'Please enter both email and password.');
      return;
    }

    if (!validateEmail(email)) {
      toast.error('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    if (!validatePassword(password)) {
      toast.error('Weak Password', 'Password must be at least 8 characters.');
      return;
    }

    setIsLoading(true);
    try {
      await authService.login(email, password);
      toast.success('Welcome Back!', 'You have successfully logged in.');
      // Navigate to main app screen (replace with your actual route)
      // router.replace('/(tabs)/home'); 
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong.';
      toast.error('Login Failed', message);
    } finally {
      setIsLoading(false);
    }
  };

  return { email, setEmail, password, setPassword, isLoading, handleLogin };
};