import React from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { useDashboard } from '../hooks/useDashboard';
import { useMovePlan } from '../hooks/useMovePlan'; // STEP 1: real PCS data
import { useMovingChecklist } from '../hooks/useMovingChecklist'; // STEP 2: real PCS data
import { useUpcomingReminders } from '../hooks/useUpcomingReminders'; // STEP 3: real PCS data
import { GreetingHeader } from '../components/GreetingHeader';
import { GreetingHeaderSkeleton } from '../components/GreetingHeader.skeleton';
import { QuickActions } from '../components/QuickActions';
import { QuickActionsSkeleton } from '../components/QuickActions.skeleton';
import { MovePlanCard } from '../components/MovePlanCard';
import { MovePlanCardSkeleton } from '../components/MovePlanCard.skeleton';
import { FeaturedProperties } from '../components/FeaturedProperties';
import { FeaturedPropertiesSkeleton } from '../components/FeaturedProperties.skeleton';
import { RecentMessages } from '../components/RecentMessages';
import { RecentMessagesSkeleton } from '../components/RecentMessages.skeleton';
import { UpcomingReminders } from '../components/UpcomingReminders';
import { UpcomingRemindersSkeleton } from '../components/UpcomingReminders.skeleton';
import { MovingChecklist } from '../components/MovingChecklist';
import { MovingChecklistSkeleton } from '../components/MovingChecklist.skeleton';

export default function HomeScreen() {
  // Everything below is UNCHANGED — still mock (loading is always false).
  const { loading } = useDashboard();
  const insets = useSafeAreaInsets();

  // STEP 1: MovePlanCard is real. Its skeleton is driven by its own
  // hook's loading flag, independent of the mock `loading` above.
  const { movePlan, loading: movePlanLoading } = useMovePlan();

  // STEP 2: MovingChecklist is real too. Same underlying GET /pcs/dashboard
  // request as useMovePlan (RTK Query dedupes it — one network call, not
  // two), but kept as its own hook/loading flag so each section's skeleton
  // still behaves independently, same as before.
  const { checklist, loading: checklistLoading } = useMovingChecklist();

  // STEP 3: UpcomingReminders is real too. Same GET /pcs/dashboard request
  // as the two hooks above — still one network call total.
  const { reminders, loading: remindersLoading } = useUpcomingReminders();

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false} >
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        contentContainerStyle={{
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        }}
      >
        {loading ? <GreetingHeaderSkeleton /> : <GreetingHeader />}

        {/* --- WIRED TO THE BACKEND: MovePlanCard (step 1) --- */}
        {movePlanLoading ? <MovePlanCardSkeleton /> : <MovePlanCard movePlan={movePlan} />}

        {loading ? <QuickActionsSkeleton /> : <QuickActions />}
        {loading ? <FeaturedPropertiesSkeleton /> : <FeaturedProperties />}

        {/* --- WIRED TO THE BACKEND: MovingChecklist (step 2) --- */}
        {checklistLoading ? <MovingChecklistSkeleton /> : <MovingChecklist checklist={checklist} />}

        {loading ? <RecentMessagesSkeleton /> : <RecentMessages />}

        {/* --- WIRED TO THE BACKEND: UpcomingReminders (step 3) --- */}
        {remindersLoading ? <UpcomingRemindersSkeleton /> : <UpcomingReminders reminders={reminders} />}
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}