import { useState } from 'react';
import { router } from 'expo-router';
import { authService } from '../services/authService';
import { useToast } from '../../../shared/hooks/useToast';
import { validateEmail, validatePassword, validatePhone } from '../../../shared/utils/validation';
import { ROUTES } from '../../../constants/routes';

export const useSignUp = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [optInUpdates, setOptInUpdates] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleSignUp = async () => {
    if (!fullName || !email || !phone || !password) { toast.error('Missing Fields', 'Please fill out all required fields.'); return; }
    if (!validateEmail(email)) { toast.error('Invalid Email', 'Enter a valid email.'); return; }
    if (!validatePhone(phone)) { toast.error('Invalid Phone', 'Enter a valid phone number.'); return; }
    if (!validatePassword(password)) { toast.error('Weak Password', 'Min. 8 characters.'); return; }
    if (password !== confirmPassword) { toast.error('Mismatch', 'Passwords do not match.'); return; }
    if (!acceptedTerms) { toast.warning('Terms Required', 'Accept the Privacy Policy to continue.'); return; }

    setIsLoading(true);
    try {
      await authService.signUp({ email, password, fullName, phone });
      toast.success('Account Created!', "Please verify your email to continue.");
      // CHANGED: Route to OTP screen, and pass ?flow=signup so the OTP screen knows where to go next
      router.replace(`${ROUTES.AUTH.VERIFY_OTP}?flow=signup`);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Something went wrong.';
      toast.error('Sign Up Failed', message);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    fullName, setFullName,
    email, setEmail,
    phone, setPhone,
    password, setPassword,
    confirmPassword, setConfirmPassword,
    acceptedTerms, setAcceptedTerms,
    optInUpdates, setOptInUpdates,
    isLoading,
    handleSignUp,
  };
};