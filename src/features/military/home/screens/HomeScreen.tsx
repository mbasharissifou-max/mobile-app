import React from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenWrapper } from '../../../../shared/components/layout/ScreenWrapper';
import { useMovePlan } from '../hooks/useMovePlan'; // STEP 1: real PCS data
import { useMovingChecklist } from '../hooks/useMovingChecklist'; // STEP 2: real PCS data
import { useUpcomingReminders } from '../hooks/useUpcomingReminders'; // STEP 3: real PCS data
import { useFeaturedProperties } from '../hooks/useFeaturedProperties'; // STEP 4: real properties data
import { useRecentMessages } from '../hooks/useRecentMessages'; // STEP 5: real conversations data
import { useUnreadNotificationCount } from '../hooks/useUnreadNotificationCount'; // STEP 6: real bell dot
import { usePullToRefresh } from '../../../../shared/hooks/usePullToRefresh';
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
import { AnnouncementsCard } from '../../../announcements/AnnouncementsCard';
import { UpcomingEvents } from '../../events/components/UpcomingEvents';

export default function HomeScreen() {
  const loading = false;
  const insets = useSafeAreaInsets();

  // STEP 1: MovePlanCard is real. Its skeleton is driven by its own
  // hook's loading flag, independent of the mock `loading` above.
  const { movePlan, loading: movePlanLoading, refetch: refetchPlan } = useMovePlan();

  // STEP 2: MovingChecklist is real too. Same underlying GET /pcs/dashboard
  // request as useMovePlan (RTK Query dedupes it — one network call, not
  // two), but kept as its own hook/loading flag so each section's skeleton
  // still behaves independently, same as before.
  const { checklist, loading: checklistLoading } = useMovingChecklist();

  // STEP 3: UpcomingReminders is real too. Same GET /pcs/dashboard request
  // as the two hooks above — still one network call total.
  const { reminders, loading: remindersLoading } = useUpcomingReminders();

  // STEP 4: FeaturedProperties is real. Own hook/skeleton, own endpoints
  // (GET /properties + GET /properties/saved/mine), separate from the PCS
  // requests above.
  const { properties, toggleSave, loading: propertiesLoading, refetch: refetchProperties, destinationLabel } = useFeaturedProperties();

  // STEP 5: RecentMessages is real too, and this is the last mock section
  // on this screen. Reuses the shared messagingApi — no new endpoint.
  const { messages, loading: messagesLoading, refetch: refetchMessages } = useRecentMessages();

  // STEP 6: GreetingHeader's bell dot is real too. Deliberately NOT given
  // its own skeleton branch — the greeting text itself already renders
  // immediately from useAuth() (no fetch needed for the name), so gating
  // the whole header behind this one small count would delay content
  // that doesn't need to wait. The dot just pops in silently once this
  // resolves — same UX as the badge on a native app icon.
  const { unreadCount, refetch: refetchUnread } = useUnreadNotificationCount();

  // Pull down to re-fetch everything on Home (PCS plan, listings, chats, bell).
  // useMovingChecklist / useUpcomingReminders share the same PCS request.
  const { refreshControl } = usePullToRefresh([refetchPlan, refetchProperties, refetchMessages, refetchUnread]);

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false} >
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={{ flex: 1 }}
        refreshControl={refreshControl}
        contentContainerStyle={{
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        }}
      >
        {loading ? <GreetingHeaderSkeleton /> : <GreetingHeader unreadCount={unreadCount} />}

        {/* --- WIRED TO THE BACKEND: MovePlanCard (step 1) --- */}
        {movePlanLoading ? <MovePlanCardSkeleton /> : <MovePlanCard movePlan={movePlan} />}

        {loading ? <QuickActionsSkeleton /> : <QuickActions />}

        <AnnouncementsCard seeAllRoute="/(military)/announcements" />

        {/* --- WIRED TO THE BACKEND: FeaturedProperties (step 4) --- */}
        {propertiesLoading ? (
          <FeaturedPropertiesSkeleton />
        ) : (
          <FeaturedProperties properties={properties} onToggleSave={toggleSave} destinationLabel={destinationLabel} />
        )}

        {/* --- WIRED TO THE BACKEND: MovingChecklist (step 2) --- */}
        {checklistLoading ? <MovingChecklistSkeleton /> : <MovingChecklist checklist={checklist} />}

        {/* --- WIRED TO THE BACKEND: RecentMessages (step 5) --- */}
        {/* Nothing to show -> the whole section (title + See All) is removed. */}
        {messagesLoading ? (
          <RecentMessagesSkeleton />
        ) : messages.length > 0 ? (
          <RecentMessages messages={messages} />
        ) : null}

        {/* --- WIRED TO THE BACKEND: UpcomingReminders (step 3) --- */}
        {remindersLoading ? (
          <UpcomingRemindersSkeleton />
        ) : reminders.length > 0 ? (
          <UpcomingReminders reminders={reminders} />
        ) : null}
        <UpcomingEvents />
        <View className="h-24" />
      </ScrollView>
    </ScreenWrapper>
  );
}
