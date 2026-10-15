// src/features/landlord/profile/screens/BusinessProfileScreen.tsx

import React from 'react';

import {
  ScrollView,
  StyleSheet,
} from 'react-native';

import { LinearGradient } from 'expo-linear-gradient';

import { useSafeAreaInsets } from
  'react-native-safe-area-context';

import { ScreenWrapper } from
  '@/shared/components/layout/ScreenWrapper';

import { useBusinessProfile } from '../hooks/useBusinessProfile';

import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';

import {
  BusinessProfileHero,
} from '../components/business-profile/BusinessProfileHero';

import {
  BusinessProfileStats,
} from '../components/business-profile/BusinessProfileStats';

import {
  BusinessInformationCard,
} from '../components/business-profile/BusinessInformationCard';

import {
  BusinessAboutCard,
} from '../components/business-profile/BusinessAboutCard';

export default function BusinessProfileScreen() {
  const insets = useSafeAreaInsets();

  const {
    business: profile,
    refetch,
    uploading,
    changeAvatar,
    changeCover,
    editing,
    saving,
    form,
    setField,
    startEditing,
    cancelEditing,
    saveEdits,
    aboutEditing,
    savingAbout,
    startAboutEditing,
    cancelAboutEditing,
    saveAbout,
  } = useBusinessProfile();

  const { refreshControl } = usePullToRefresh(refetch);

  return (
    <ScreenWrapper
      paddingHorizontal={0}
      safeTop={false}
      safeBottom={false}
    >

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={refreshControl}
        keyboardShouldPersistTaps="handled"
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom:
              insets.bottom + 120,
          },
        ]}
      >

        {/* Hero */}
        <BusinessProfileHero
          profile={profile}
          uploading={uploading}
          onChangeCover={changeCover}
          onChangeAvatar={changeAvatar}
        />

        {/* Stats */}
        <BusinessProfileStats
          stats={profile.stats}
        />

        {/* Business Information */}
        <BusinessInformationCard
          information={profile.information}
          editing={editing}
          saving={saving}
          form={form}
          onChange={setField}
          onEdit={startEditing}
          onCancel={cancelEditing}
          onSave={saveEdits}
        />

        {/* About */}
        <BusinessAboutCard
          text={profile.about}
          editing={aboutEditing}
          saving={savingAbout}
          value={form.about}
          onChange={(v) => setField('about', v)}
          onEdit={startAboutEditing}
          onCancel={cancelAboutEditing}
          onSave={saveAbout}
        />

      </ScrollView>

    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
  },
});
