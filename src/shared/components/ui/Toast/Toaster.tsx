// src/shared/components/ui/Toast/Toaster.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { toastEmitter, ToastData } from '../../../utils/toast';

const TOAST_ICONS: Record<ToastData['type'], keyof typeof Ionicons.glyphMap> = { success: 'checkmark-circle', error: 'close-circle', info: 'information-circle', warning: 'warning' };
const TOAST_COLORS: Record<ToastData['type'], string> = { success: '#10B981', error: '#EF4444', info: '#3B82F6', warning: '#F59E0B' };

const ToastItem = ({ toast, onDismiss }: { toast: ToastData; onDismiss: () => void }) => {
  const translateY = useSharedValue(-80);
  const opacity = useSharedValue(0);
  useEffect(() => { translateY.value = withSpring(0, { damping: 15 }); opacity.value = withTiming(1, { duration: 200 }); }, []);
  const animStyle = useAnimatedStyle(() => ({ transform: [{ translateY: translateY.value }], opacity: opacity.value }));
  const iconColor = TOAST_COLORS[toast.type];

  return (
    <Animated.View style={[animStyle as object, { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.12, shadowRadius: 12, elevation: 6, backgroundColor: '#FFFFFF', borderRadius: 16, padding: 16, marginBottom: 8, flexDirection: 'row', alignItems: 'flex-start', gap: 12 }]}>
      <Ionicons name={TOAST_ICONS[toast.type]} size={22} color={iconColor} />
      <View className="flex-1">
        <Text style={{ fontWeight: '700', fontSize: 14, color: '#0D1B2E' }}>{toast.title}</Text>
        {toast.message && <Text style={{ fontSize: 13, color: '#6A7282', marginTop: 2 }}>{toast.message}</Text>}
      </View>
      <Pressable onPress={onDismiss} hitSlop={8}><Ionicons name="close" size={18} color="#99A1AF" /></Pressable>
    </Animated.View>
  );
};

export const Toaster = () => {
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const insets = useSafeAreaInsets();
  useEffect(() => { const unsub = toastEmitter.subscribe(setToasts); return unsub; }, []);
  if (toasts.length === 0) return null;
  return (
    <View style={{ position: 'absolute', top: insets.top + 8, left: 16, right: 16, zIndex: 9999 }} pointerEvents="box-none">
      {toasts.map((t) => <ToastItem key={t.id} toast={t} onDismiss={() => toastEmitter.dismiss(t.id)} />)}
    </View>
  );
};