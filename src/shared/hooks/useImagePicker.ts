// Opens the photo library and resolves with the chosen image's local URI
// (or null if the user cancelled / denied permission).

import { useCallback } from 'react';
import * as ImagePicker from 'expo-image-picker';
import { useToast } from './useToast';

interface PickOptions {
  /** Crop ratio shown in the editor, e.g. [1, 1] for avatars, [16, 9] for covers. */
  aspect?: [number, number];
}

export function useImagePicker() {
  const toast = useToast();

  return useCallback(
    async ({ aspect = [1, 1] }: PickOptions = {}): Promise<string | null> => {
      try {
        const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (permission.status !== 'granted') {
          toast.error('Permission needed', 'Allow photo library access to choose a photo.');
          return null;
        }
        const result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ['images'],
          allowsEditing: true,
          aspect,
          quality: 0.8,
        });
        if (result.canceled || !result.assets?.[0]?.uri) return null;
        return result.assets[0].uri;
      } catch {
        toast.error('Could not open your photos', 'Please try again.');
        return null;
      }
    },
    [toast],
  );
}
