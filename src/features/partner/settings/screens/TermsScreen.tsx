import React from 'react';
import { parseCmsBlocks, useCmsPage } from '@/features/cms/cmsApi';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { colors } from '@/shared/theme/colors';

export default function TermsScreen() {
  const cms = useCmsPage('terms-of-service');
  const router = useRouter();
  const handleBack = () => {
    router.back();
  };

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Pressable onPress={handleBack} hitSlop={8}>
            <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
          </Pressable>
          <Text style={styles.headerTitle}>Terms of Service</Text>
          <View style={{ width: 24 }} />
        </View>

        <View style={styles.body}>
          {cms ? (
            <>
              {cms.updatedAt ? (
                <Text style={styles.lastUpdated}>
                  Last updated: {new Date(cms.updatedAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </Text>
              ) : null}
              {parseCmsBlocks(cms.content).map((block, index) => (
                <Text key={index} style={block.kind === 'heading' ? styles.heading : styles.paragraph}>
                  {block.text}
                </Text>
              ))}
            </>
          ) : (
            <>
            <Text style={styles.lastUpdated}>Last updated: January 2025</Text>
            <Text style={styles.heading}>1. Acceptance of Terms</Text>
            <Text style={styles.paragraph}>By accessing and using the HouseOps Partner portal, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to abide by these terms, you are not authorized to use or access the Partner portal.</Text>
            <Text style={styles.heading}>2. Use of Service</Text>
            <Text style={styles.paragraph}>The Partner portal provides installation staff and community partners with tools to publish resources, post job openings, organize events, and track engagement with military families. You agree to use the service only for lawful purposes and in accordance with these Terms.</Text>
            <Text style={styles.heading}>3. Account Responsibility</Text>
            <Text style={styles.paragraph}>You are responsible for maintaining the confidentiality of your account information. You agree to notify HouseOps immediately of any unauthorized use of your account. HouseOps cannot be held liable for any loss or damage arising from your failure to maintain the security of your account.</Text>
            <Text style={styles.heading}>4. Posted Content</Text>
            <Text style={styles.paragraph}>You are responsible for the accuracy of any resources, job postings, and events you publish through the Partner portal. HouseOps reserves the right to remove content that is inaccurate, misleading, or does not comply with our community guidelines.</Text>
            <Text style={styles.heading}>5. Reports and Data</Text>
            <Text style={styles.paragraph}>Engagement reports provided through the portal are for informational purposes to help you understand impact on your installation. They should not be considered official Department of Defense statistics.</Text>
            <Text style={styles.heading}>6. Limitation of Liability</Text>
            <Text style={styles.paragraph}>HouseOps shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the Partner portal, even if HouseOps has been advised of the possibility of such damages.</Text>
            <Text style={styles.heading}>7. Changes to Terms</Text>
            <Text style={styles.paragraph}>HouseOps reserves the right to modify these terms at any time. We will notify partners of significant changes via email or in-app notification. Continued use of the service after changes constitutes acceptance of the new terms.</Text>
            </>
          )}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 56, paddingHorizontal: 20, paddingBottom: 16 },
  headerTitle: { fontSize: 18, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary },
  body: { paddingHorizontal: 20, gap: 12 },
  lastUpdated: { fontSize: 12, fontFamily: 'Inter_400Regular', color: colors.textSecondary, marginBottom: 8 },
  heading: { fontSize: 16, fontFamily: 'Inter_600SemiBold', color: colors.textPrimary, marginTop: 8 },
  paragraph: { fontSize: 14, fontFamily: 'Inter_400Regular', color: colors.textSecondary, lineHeight: 22 },
});