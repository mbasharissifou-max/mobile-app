import React from 'react';
import { ScrollView, View, Text, Pressable, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { colors } from '../../../../shared/theme';
import { useVerification } from '../hooks/useVerification';
import DocumentRow from '../components/DocumentRow';
import VerificationTimeline from '../components/VerificationTimeline';

export default function VerificationScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { steps, documents, overallProgress, handleUpload } = useVerification();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }} contentContainerStyle={{ paddingTop: insets.top, paddingBottom: insets.bottom }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 16, flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 }}>
          <Pressable onPress={() => router.back()} style={{ width: 40, height: 40, borderRadius: 14, backgroundColor: colors.mutedBg, justifyContent: 'center', alignItems: 'center' }}>
            <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
          </Pressable>
          <Text style={{ fontSize: 22, color: colors.textPrimary, fontWeight: '700' }}>Verification Status</Text>
        </View>
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <View style={{ backgroundColor: colors.surfaceWarm, borderWidth: 1.17, borderColor: 'rgba(255,255,255,0.8)', borderRadius: 24, padding: 20 }}>
            <Text style={{ color: colors.textPrimary, fontSize: 16, fontWeight: '700', marginBottom: 8 }}>{overallProgress}% Complete</Text>
            <View style={{ height: 8, borderRadius: 4, backgroundColor: colors.mutedBg, marginBottom: 8 }}>
              <View style={{ height: 8, borderRadius: 4, backgroundColor: colors.primary, width: `${overallProgress}%` as any }} />
            </View>
            <View style={{ backgroundColor: colors.warningLight, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10, alignSelf: 'flex-start' }}>
              <Text style={{ color: colors.warning, fontSize: 12, fontWeight: '600' }}>In Review</Text>
            </View>
          </View>
        </View>
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ fontSize: 16, color: colors.textPrimary, fontWeight: '700', marginBottom: 8 }}>Property Verification</Text>
          {documents.map((doc) => <DocumentRow key={doc.id} doc={doc} onUpload={handleUpload} />)}
        </View>
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Text style={{ fontSize: 16, color: colors.textPrimary, fontWeight: '700', marginBottom: 12 }}>Verification Timeline</Text>
          <VerificationTimeline steps={steps} />
        </View>
        <View style={{ paddingHorizontal: 20, marginBottom: 20 }}>
          <Pressable 
            onPress={() => Alert.alert("Upload", "Document upload functionality coming soon!")} 
            style={{ backgroundColor: colors.primary, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center' }}
          >
            <Text style={{ color: '#FFFFFF', fontWeight: '600', fontSize: 15 }}>Upload Missing Documents</Text>
          </Pressable>
        </View>
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}