import { useState } from 'react';
import { router } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { useRegisterMutation } from '../services/authApi';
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
  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const toast = useToast();
  const [register, { isLoading }] = useRegisterMutation();

  const pickAvatar = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      toast.error('Permission Needed', 'Allow photo access to add a profile picture.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setAvatarUri(result.assets[0].uri);
    }
  };

  const handleSignUp = async () => {
    if (!fullName || !email || !phone || !password) { toast.error('Missing Fields', 'Please fill out all required fields.'); return; }
    if (!validateEmail(email)) { toast.error('Invalid Email', 'Enter a valid email.'); return; }
    if (!validatePhone(phone)) { toast.error('Invalid Phone', 'Enter a valid phone number.'); return; }
    if (!validatePassword(password)) { toast.error('Weak Password', 'Min. 8 characters.'); return; }
    if (password !== confirmPassword) { toast.error('Mismatch', 'Passwords do not match.'); return; }
    if (!acceptedTerms) { toast.warning('Terms Required', 'Accept the Privacy Policy to continue.'); return; }

    try {
      const result = await register({
        name: fullName,
        email,
        password,
        phone,
        acceptedTerms,
        image: avatarUri
          ? {
              uri: avatarUri,
              name: 'avatar.jpg',
              type: 'image/jpeg',
            }
          : undefined,
      }).unwrap();
      console.log('SIGNUP SUCCESS:', result);
      toast.success('Success', result.message);
      // Pass email through so the OTP screen knows which address to verify.
      router.replace(
        `${ROUTES.AUTH.VERIFY_OTP}?flow=signup&email=${encodeURIComponent(result.email)}`,
      );
   } catch (error) {
  console.log('SIGNUP ERROR RAW:', JSON.stringify(error));
  console.log('SIGNUP ERROR TYPEOF:', typeof error, error);
  const message =
    error && typeof error === 'object' && 'message' in error
      ? String((error as { message?: unknown }).message)
      : 'Something went wrong.';
  toast.error(message);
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
    avatarUri,
    pickAvatar,
    isLoading,
    handleSignUp,
  };
};