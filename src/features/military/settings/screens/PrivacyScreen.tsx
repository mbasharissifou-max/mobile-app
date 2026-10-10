import React from 'react';
import { parseCmsBlocks, useCmsPage } from '@/features/cms/cmsApi';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { colors } from '@/shared/theme/colors';

export default function PrivacyScreen() {
  const cms = useCmsPage('privacy-policy');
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
          <Text style={styles.headerTitle}>Privacy Policy</Text>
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
            <Text style={styles.heading}>1. Information We Collect</Text>
            <Text style={styles.paragraph}>We collect information you provide directly, such as your name, email, military branch, duty station, and preferences. We also collect usage data to improve the service experience.</Text>
            <Text style={styles.heading}>2. How We Use Your Information</Text>
            <Text style={styles.paragraph}>Your information is used to provide and personalize our services, including property recommendations, BAH calculations, and utility connection assistance. We may also use aggregated data for analytics and service improvement.</Text>
            <Text style={styles.heading}>3. Information Sharing</Text>
            <Text style={styles.paragraph}>We do not sell your personal information to third parties. We may share information with property managers and utility providers only with your explicit consent and for the purpose of facilitating connections through our platform.</Text>
            <Text style={styles.heading}>4. Data Security</Text>
            <Text style={styles.paragraph}>We implement industry-standard security measures including encryption in transit (TLS/SSL) and at rest. Access to personal data is restricted to authorized personnel who need it for service delivery.</Text>
            <Text style={styles.heading}>5. Your Rights</Text>
            <Text style={styles.paragraph}>You have the right to access, correct, or delete your personal data at any time through your account settings. You may also request a copy of your data or opt out of communications.</Text>
            <Text style={styles.heading}>6. Data Retention</Text>
            <Text style={styles.paragraph}>We retain your personal data only as long as necessary to provide our services or as required by law. Upon account deletion, your data will be removed within 30 days.</Text>
            <Text style={styles.heading}>7. Contact</Text>
            <Text style={styles.paragraph}>For privacy-related inquiries, contact our Data Protection Officer at privacy@houseops.com.</Text>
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