import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useAuth } from '../../../../shared/context/AuthContext';
import { ROUTES } from '../../../../constants/routes';
import { Avatar } from '../../../../shared/components/ui/Avatar';
import { colors } from '@/shared/theme/colors';
export const GreetingHeader = ({ unreadCount = 0 }: { unreadCount?: number }) => {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] ?? 'There';

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <View className="flex-row justify-between items-center pt-2 px-5 pb-4 w-full">
      <View className="flex-1 mr-4">
        <Text className="text-[#0D1B2E] text-[26px] font-bold leading-[32px]">
          {getGreeting()}, {firstName} 👋
        </Text>
        <Text className="text-[#6A7282] text-[13px] font-normal leading-[20px] mt-1">
          Ready for your next PCS move?
        </Text>
      </View>

      <View className="flex-row items-center gap-3">
        {/* --- THIS IS THE NOTIFICATION BELL ICON --- */}
        <Pressable
          className="w-11 h-11 rounded-2xl bg-white/80 border-[1.17px] border-white/90 items-center justify-center relative"
          onPress={() => router.push(ROUTES.MILITARY.NOTIFICATIONS)} // <--- This line navigates to Notifications!
          style={{ shadowColor: colors.primary, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 }}
        >
          <Ionicons name="notifications-outline" size={22} color={colors.primary} />
          {/* Red dot for unread notifications — only when the server
              actually reports unread items (STEP 6: GET
              /notifications/unread-count) */}
          {unreadCount > 0 && (
            <View className="absolute top-2 right-2 w-2 h-2 bg-[#FB2C36] rounded-full border border-white" />
          )}
        </Pressable>

        <Pressable
          onPress={() => router.push(ROUTES.MILITARY.PROFILE)}
          style={{ shadowColor: colors.primary, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.12, shadowRadius: 8, elevation: 4 }}
        >
          <Avatar name={user?.name} uri={user?.avatarUrl} size={44} />
        </Pressable>
      </View>
    </View>
  );
};