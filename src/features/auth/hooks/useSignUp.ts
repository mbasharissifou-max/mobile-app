import { useState } from 'react';
import { router } from 'expo-router';
import { authService } from '@//features/auth/services/authService';
import { validateEmail, validatePassword, validatePhone } from '@//shared/utils/validation';
import { useToast } from '../../../shared/hooks/useToast';

export const useSignUp = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [optInUpdates, setOptInUpdates] = useState(false); // <-- Added this line
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();

  const handleSignUp = async () => {
    if (!fullName || !email || !phone || !password) {
      toast.error('Missing Fields', 'Please fill out all required fields.');
      return;
    }

    if (!validateEmail(email)) {
      toast.error('Invalid Email', 'Please enter a valid email address.');
      return;
    }

    if (!validatePhone(phone)) {
      toast.error('Invalid Phone', 'Please enter a valid phone number.');
      return;
    }

    if (!validatePassword(password)) {
      toast.error('Weak Password', 'Password must be at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      toast.error('Mismatch', 'Passwords do not match.');
      return;
    }

    if (!acceptedTerms) {
      toast.warning('Terms & Conditions', 'You must accept the Privacy Policy to continue.');
      return;
    }

    setIsLoading(true);
    try {
      await authService.signUp({ email, password, fullName });
      toast.success('Account Created!', "Let's personalize your experience.");
      // CHANGE THIS: Redirect to the new Step 1 flow
      router.replace('/auth/role-selection'); 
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
    optInUpdates, setOptInUpdates, // <-- Added to return object
    isLoading, handleSignUp
  };
};