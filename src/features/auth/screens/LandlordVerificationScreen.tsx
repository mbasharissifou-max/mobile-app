// src/features/auth/screens/LandlordVerificationScreen.tsx

import React, {
  useMemo,
  useState,
} from 'react';

import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  useRouter,
} from 'expo-router';

import {
  Ionicons,
} from '@expo/vector-icons';

import {
  LinearGradient,
} from 'expo-linear-gradient';

import {
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import HouseOpsLogo from
  '@/assets/illustrations/houseops_logo.svg';

import {
  ScreenWrapper,
} from '@/shared/components/layout/ScreenWrapper';

import {
  useToast,
} from '@/shared/hooks/useToast';

import {
  ROUTES,
} from '@/constants/routes';

interface VerificationDocument {
  id: string;
  label: string;
  uploaded: boolean;
}

interface VerificationSectionProps {
  title: string;

  icon:
    | 'business-outline'
    | 'person-outline';

  documents:
    VerificationDocument[];

  onUpload:
    (id: string) => void;
}

/*
|--------------------------------------------------------------------------
| Verification Section
|--------------------------------------------------------------------------
*/

function VerificationSection({
  title,
  icon,
  documents,
  onUpload,
}: VerificationSectionProps) {
  const completed =
    documents.filter(
      (document) =>
        document.uploaded
    ).length;

  const progress =
    documents.length > 0
      ? completed /
        documents.length
      : 0;

  return (
    <View style={styles.verificationCard}>
      {/* CARD HEADER */}
      <View style={styles.cardHeader}>
        <View style={styles.cardHeaderLeft}>
          <View style={styles.sectionIcon}>
            <Ionicons
              name={icon}
              size={18}
              color="#163B73"
            />
          </View>

          <View>
            <Text style={styles.sectionTitle}>
              {title}
            </Text>

            <Text style={styles.progressLabel}>
              {completed}/{documents.length} completed
            </Text>
          </View>
        </View>

        <View style={styles.progressRight}>
          <View style={styles.progressTrack}>
            <LinearGradient
              colors={[
                '#163B73',
                '#275DAD',
              ]}
              start={{
                x: 0,
                y: 0.5,
              }}
              end={{
                x: 1,
                y: 0.5,
              }}
              style={[
                styles.progressFill,

                {
                  width:
                    `${Math.max(
                      progress * 100,
                      0
                    )}%`,
                },
              ]}
            />
          </View>

          <Ionicons
            name="remove-outline"
            size={16}
            color="#6B7FA3"
          />
        </View>
      </View>

      {/* DOCUMENT ROWS */}
      <View style={styles.documentList}>
        {documents.map(
          (
            document,
            index
          ) => (
            <View
              key={document.id}
              style={[
                styles.documentRow,

                index > 0 &&
                  styles.documentRowSpacing,
              ]}
            >
              <View style={styles.documentLeft}>
                <Ionicons
                  name={
                    document.uploaded
                      ? 'checkmark-circle-outline'
                      : 'alert-circle-outline'
                  }
                  size={16}
                  color={
                    document.uploaded
                      ? '#22C55E'
                      : '#F59E0B'
                  }
                />

                <Text
                  style={
                    styles.documentLabel
                  }
                >
                  {document.label}
                </Text>
              </View>

              {document.uploaded ? (
                <View
                  style={
                    styles.uploadedBadge
                  }
                >
                  <Text
                    style={
                      styles.uploadedText
                    }
                  >
                    Uploaded
                  </Text>
                </View>
              ) : (
                <Pressable
                  onPress={() =>
                    onUpload(
                      document.id
                    )
                  }
                  style={({ pressed }) => [
                    styles.uploadButton,

                    pressed &&
                      styles.pressed,
                  ]}
                >
                  <Ionicons
                    name="cloud-upload-outline"
                    size={11}
                    color="#FFFFFF"
                  />

                  <Text
                    style={
                      styles.uploadButtonText
                    }
                  >
                    Upload
                  </Text>
                </Pressable>
              )}
            </View>
          )
        )}
      </View>
    </View>
  );
}

/*
|--------------------------------------------------------------------------
| Main Screen
|--------------------------------------------------------------------------
*/

export default function LandlordVerificationScreen() {
  const router = useRouter();

  const toast = useToast();

  const insets =
    useSafeAreaInsets();

  /*
   * Matches your Figma starting state:
   *
   * Business License = Uploaded
   * Tax Certificate = Upload
   * Company Registration = Upload
   *
   * Government ID = Uploaded
   * Passport = Upload
   * Driving License = Upload
   */

  const [
    businessDocuments,
    setBusinessDocuments,
  ] = useState<
    VerificationDocument[]
  >([
    {
      id: 'business-license',
      label: 'Business License',
      uploaded: true,
    },

    {
      id: 'tax-certificate',
      label: 'Tax Certificate',
      uploaded: false,
    },

    {
      id: 'company-registration',
      label: 'Company Registration',
      uploaded: false,
    },
  ]);

  const [
    identityDocuments,
    setIdentityDocuments,
  ] = useState<
    VerificationDocument[]
  >([
    {
      id: 'government-id',
      label: 'Government ID',
      uploaded: true,
    },

    {
      id: 'passport',
      label: 'Passport',
      uploaded: false,
    },

    {
      id: 'driving-license',
      label: 'Driving License',
      uploaded: false,
    },
  ]);

  const [
    isSubmitting,
    setIsSubmitting,
  ] = useState(false);

  /*
  |--------------------------------------------------------------------------
  | Progress
  |--------------------------------------------------------------------------
  */

  const totalUploaded =
    useMemo(
      () =>
        [
          ...businessDocuments,
          ...identityDocuments,
        ].filter(
          (document) =>
            document.uploaded
        ).length,
      [
        businessDocuments,
        identityDocuments,
      ]
    );

  /*
  |--------------------------------------------------------------------------
  | Upload handlers
  |--------------------------------------------------------------------------
  */

  const handleBusinessUpload = (
    id: string
  ) => {
    setBusinessDocuments(
      (current) =>
        current.map(
          (document) =>
            document.id === id
              ? {
                  ...document,
                  uploaded: true,
                }
              : document
        )
    );

    toast.success(
      'Document Uploaded',
      'Your business document has been added.'
    );
  };

  const handleIdentityUpload = (
    id: string
  ) => {
    setIdentityDocuments(
      (current) =>
        current.map(
          (document) =>
            document.id === id
              ? {
                  ...document,
                  uploaded: true,
                }
              : document
        )
    );

    toast.success(
      'Document Uploaded',
      'Your identity document has been added.'
    );
  };

  /*
  |--------------------------------------------------------------------------
  | Submit
  |--------------------------------------------------------------------------
  */

  const handleSubmit = () => {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    /*
     * Mock submit for now.
     * Replace this with API later.
     */
    setTimeout(() => {
      setIsSubmitting(false);

      toast.success(
        'Verification Submitted',
        `${totalUploaded} documents submitted for review.`
      );

      router.replace(
        ROUTES.LANDLORD.HOME
      );
    }, 900);
  };

  return (
    <ScreenWrapper
      paddingHorizontal={0}
      safeTop={false}
      safeBottom={false}
    >
      <LinearGradient
        colors={[
          '#FAFBFC',
          '#EEF4FF',
          '#F5F7FA',
        ]}
        locations={[
          0.0849,
          0.5415,
          0.9151,
        ]}
        start={{
          x: 0.15,
          y: 0,
        }}
        end={{
          x: 0.85,
          y: 1,
        }}
        style={styles.screen}
      >
        {/* Decorative Background */}
        <View
          pointerEvents="none"
          style={styles.blueBlobTop}
        />

        <View
          pointerEvents="none"
          style={styles.blueBlobBottom}
        />

        <View
          pointerEvents="none"
          style={styles.goldBlob}
        />

        {/* ======================================================
            HEADER
        ====================================================== */}

        <View
          style={[
            styles.header,

            {
              paddingTop:
                Math.max(
                  insets.top,
                  20
                ),
            },
          ]}
        >
          <View style={styles.logoRow}>
            <HouseOpsLogo
              width={28}
              height={28}
            />

            <Text style={styles.logoText}>
              HouseOps
            </Text>
          </View>

          <Pressable
            onPress={() =>
              router.back()
            }
            hitSlop={8}
          >
            <Text style={styles.backText}>
              Back
            </Text>
          </Pressable>
        </View>

        {/* ======================================================
            CONTENT
        ====================================================== */}

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={
            styles.scrollContent
          }
          showsVerticalScrollIndicator={
            false
          }
        >
          {/* Step Label */}
          <Text style={styles.stepLabel}>
            STEP 1 OF 2
          </Text>

          {/* Business Verification */}
          <VerificationSection
            title="Business Verification"
            icon="business-outline"
            documents={
              businessDocuments
            }
            onUpload={
              handleBusinessUpload
            }
          />

          {/* Identity Verification */}
          <VerificationSection
            title="Identity Verification"
            icon="person-outline"
            documents={
              identityDocuments
            }
            onUpload={
              handleIdentityUpload
            }
          />
        </ScrollView>

        {/* ======================================================
            SUBMIT
        ====================================================== */}

        <View
          style={[
            styles.footer,

            {
              paddingBottom:
                Math.max(
                  insets.bottom + 12,
                  20
                ),
            },
          ]}
        >
          <Pressable
            disabled={isSubmitting}
            onPress={handleSubmit}
            style={({ pressed }) => [
              styles.submitWrapper,

              pressed &&
                styles.pressed,

              isSubmitting &&
                styles.submitting,
            ]}
          >
            <LinearGradient
              colors={[
                '#163B73',
                '#275DAD',
              ]}
              start={{
                x: 0,
                y: 0,
              }}
              end={{
                x: 1,
                y: 1,
              }}
              style={styles.submitButton}
            >
              <Text
                style={
                  styles.submitButtonText
                }
              >
                {isSubmitting
                  ? 'Submitting...'
                  : 'Submit Verification'}
              </Text>
            </LinearGradient>
          </Pressable>
        </View>
      </LinearGradient>
    </ScreenWrapper>
  );
}

const styles =
  StyleSheet.create({
    screen: {
      flex: 1,
    },

    /*
    |--------------------------------------------------------------------------
    | Background
    |--------------------------------------------------------------------------
    */

    blueBlobTop: {
      position: 'absolute',

      width: 260,
      height: 260,

      borderRadius: 130,

      right: -50,
      top: -60,

      backgroundColor:
        'rgba(39,93,173,0.08)',
    },

    blueBlobBottom: {
      position: 'absolute',

      width: 300,
      height: 300,

      borderRadius: 150,

      left: -90,
      bottom: 60,

      backgroundColor:
        'rgba(22,59,115,0.05)',
    },

    goldBlob: {
      position: 'absolute',

      width: 180,
      height: 180,

      borderRadius: 90,

      right: -30,
      top: 300,

      backgroundColor:
        'rgba(244,197,66,0.035)',
    },

    /*
    |--------------------------------------------------------------------------
    | Header
    |--------------------------------------------------------------------------
    */

    header: {
      minHeight: 81,

      paddingHorizontal: 20,
      paddingBottom: 4,

      flexDirection: 'row',
      alignItems: 'center',
      justifyContent:
        'space-between',

      zIndex: 2,
    },

    logoRow: {
      height: 28,

      flexDirection: 'row',
      alignItems: 'center',

      gap: 10,
    },

    logoText: {
      fontFamily:
        'Inter_700Bold',

      fontSize: 20,
      lineHeight: 20,

      letterSpacing: -0.5,

      color: '#163B73',
    },

    backText: {
      fontFamily:
        'Inter_600SemiBold',

      fontSize: 13,

      color: '#163B73',
    },

    /*
    |--------------------------------------------------------------------------
    | Scroll
    |--------------------------------------------------------------------------
    */

    scroll: {
      flex: 1,
    },

    scrollContent: {
      paddingHorizontal: 20,
      paddingTop: 12,
      paddingBottom: 20,

      gap: 35,
    },

    stepLabel: {
      marginBottom: -19,

      fontFamily:
        'Inter_700Bold',

      fontSize: 11,
      lineHeight: 16,

      letterSpacing: 1.1,

      color: '#275DAD',
    },

    /*
    |--------------------------------------------------------------------------
    | Verification Card
    |--------------------------------------------------------------------------
    */

    verificationCard: {
      width: '100%',

      borderRadius: 16,

      backgroundColor:
        'rgba(255,255,255,0.85)',

      borderWidth: 1.17,

      borderColor:
        'rgba(255,255,255,0.60)',

      shadowColor:
        '#163B73',

      shadowOffset: {
        width: 0,
        height: 8,
      },

      shadowOpacity: 0.12,
      shadowRadius: 32,

      elevation: 5,

      overflow: 'hidden',
    },

    /*
    |--------------------------------------------------------------------------
    | Card Header
    |--------------------------------------------------------------------------
    */

    cardHeader: {
      minHeight: 72,

      padding: 16,

      flexDirection: 'row',
      justifyContent:
        'space-between',
      alignItems: 'center',
    },

    cardHeaderLeft: {
      flex: 1,

      flexDirection: 'row',
      alignItems: 'center',

      gap: 12,
    },

    sectionIcon: {
      width: 40,
      height: 40,

      borderRadius: 20,

      backgroundColor:
        'rgba(22,59,115,0.07)',

      justifyContent: 'center',
      alignItems: 'center',
    },

    sectionTitle: {
      fontFamily:
        'Inter_700Bold',

      fontSize: 14,
      lineHeight: 20,

      color: '#1A2A3A',
    },

    progressLabel: {
      fontFamily:
        'Inter_500Medium',

      fontSize: 12,
      lineHeight: 16,

      color: '#6B7FA3',
    },

    progressRight: {
      flexDirection: 'row',
      alignItems: 'center',

      gap: 8,
    },

    progressTrack: {
      width: 56,
      height: 8,

      borderRadius: 999,

      overflow: 'hidden',

      backgroundColor:
        '#EEF3FA',
    },

    progressFill: {
      height: 8,

      borderRadius: 999,
    },

    /*
    |--------------------------------------------------------------------------
    | Documents
    |--------------------------------------------------------------------------
    */

    documentList: {
      paddingHorizontal: 16,
      paddingBottom: 16,
      paddingTop: 0,

      borderTopWidth: 1.17,

      borderTopColor:
        'rgba(22,59,115,0.10)',
    },

    documentRow: {
      minHeight: 44,

      marginTop: 12,
      paddingHorizontal: 12,

      borderRadius: 20,

      backgroundColor:
        '#F8FAFD',

      flexDirection: 'row',
      alignItems: 'center',
      justifyContent:
        'space-between',
    },

    documentRowSpacing: {
      marginTop: 8,
    },

    documentLeft: {
      flex: 1,

      flexDirection: 'row',
      alignItems: 'center',

      gap: 8,
    },

    documentLabel: {
      flexShrink: 1,

      fontFamily:
        'Inter_500Medium',

      fontSize: 14,
      lineHeight: 20,

      color: '#1A2A3A',
    },

    uploadedBadge: {
      minHeight: 20,

      paddingHorizontal: 8,
      paddingVertical: 2,

      borderRadius: 999,

      backgroundColor:
        'rgba(34,197,94,0.12)',

      justifyContent: 'center',
      alignItems: 'center',
    },

    uploadedText: {
      fontFamily:
        'Inter_600SemiBold',

      fontSize: 12,
      lineHeight: 16,

      color: '#16A34A',
    },

    uploadButton: {
      height: 28,

      paddingHorizontal: 12,

      borderRadius: 16,

      backgroundColor:
        '#163B73',

      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',

      gap: 4,
    },

    uploadButtonText: {
      fontFamily:
        'Inter_600SemiBold',

      fontSize: 12,
      lineHeight: 16,

      color: '#FFFFFF',
    },

    /*
    |--------------------------------------------------------------------------
    | Footer
    |--------------------------------------------------------------------------
    */

    footer: {
      paddingHorizontal: 20,
      paddingTop: 10,
    },

    submitWrapper: {
      width: '100%',
      height: 44,

      borderRadius: 20,

      shadowColor:
        '#163B73',

      shadowOffset: {
        width: 0,
        height: 4,
      },

      shadowOpacity: 0.30,
      shadowRadius: 16,

      elevation: 6,
    },

    submitButton: {
      width: '100%',
      height: 44,

      borderRadius: 20,

      alignItems: 'center',
      justifyContent: 'center',
    },

    submitButtonText: {
      fontFamily:
        'Inter_600SemiBold',

      fontSize: 14,
      lineHeight: 20,

      textAlign: 'center',

      color: '#FFFFFF',
    },

    pressed: {
      opacity: 0.78,
    },

    submitting: {
      opacity: 0.7,
    },
  });