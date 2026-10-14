import React from 'react';

import {
  View,
} from 'react-native';

import {
  ScreenWrapper,
} from '@/shared/components/layout/ScreenWrapper';

import {
  CurrentPropertyCard,
} from '../components/CurrentPropertyCard';

import {
  HelpfulInformationCard,
} from '../components/HelpfulInformationCard';

import {
  QuickCategoriesSection,
} from '../components/QuickCategoriesSection';

import {
  RecentlyConnectedSection,
} from '../components/RecentlyConnectedSection';

import {
  UtilitiesHeader,
} from '../components/UtilitiesHeader';

import {
  useUtilities,
} from '../hooks/useUtilities';

export default function UtilitiesScreen() {
 const {
  currentProperty,
  categories,
  helpfulInformation,
  recentConnections,
  handleCategoryPress,
  handleRecentConnectionPress,
  refetch,
} = useUtilities();

  return (
    <ScreenWrapper
      scrollable
      onRefresh={refetch}
      contentPadding={0}
      safeTop={false}
      safeBottom={false}
    >
      <View className="px-5 pt-4">
        <UtilitiesHeader />

        <CurrentPropertyCard
          property={currentProperty}
        />

        <QuickCategoriesSection
          categories={categories}
          onCategoryPress={
            handleCategoryPress
          }
        />

        <HelpfulInformationCard
          items={helpfulInformation}
        />

        <RecentlyConnectedSection
  connections={
    recentConnections
  }
  onConnectionPress={
    handleRecentConnectionPress
  }
/>
      </View>
    </ScreenWrapper>
  );
}