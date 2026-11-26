// src/features/military/pcs/screens/PCSDashboardScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { colors } from '@/shared/theme/colors';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { usePCSDashboard } from '../hooks/usePCSDashboard';
import MoveProgressCard from '../components/MoveProgressCard';
import TaskCard from '../components/TaskCard';
import AddNewTaskButton from '../components/AddNewTaskButton';

export default function PCSDashboardScreen() {
  const router = useRouter();
  const { currentMove, pendingTasks, completedTasks, loading, error, hasMove, refetch } = usePCSDashboard();
  const [showCompleted, setShowCompleted] = useState(false);
  // Move date, destination and current base are edited in Edit Profile; the
  // server keeps this move in sync.
  const editMove = () => router.push('/(military)/profile/edit' as any);

  return (
    <ScreenWrapper scrollable paddingHorizontal={0} contentPadding={0} safeBottom={false} onRefresh={refetch}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.heading}>PCS Dashboard</Text>
        {hasMove && (
          <TouchableOpacity style={styles.editMoveBtn} onPress={editMove} activeOpacity={0.7}>
            <Ionicons name="create-outline" size={16} color={colors.primary} />
            <Text style={styles.editMoveText}>Edit move</Text>
          </TouchableOpacity>
        )}
      </View>

      {loading && (
        <View style={styles.centerState}>
          <ActivityIndicator color={colors.primary} />
        </View>
      )}

      {!loading && error && (
        <View style={styles.centerState}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}

      {!loading && !error && !hasMove && (
        <View style={styles.centerState}>
          <Text style={styles.emptyTitle}>No move set up yet</Text>
          <Text style={styles.emptySubtitle}>
            Add your destination and move date and we will create a starter checklist for you.
          </Text>
          <TouchableOpacity style={styles.setupBtn} onPress={editMove} activeOpacity={0.8}>
            <Text style={styles.setupBtnText}>Set up my move</Text>
          </TouchableOpacity>
        </View>
      )}

      {!loading && !error && hasMove && currentMove && (
        <>
          {/* Progress card */}
          <MoveProgressCard move={currentMove} />

          {/* Upcoming tasks */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upcoming Tasks</Text>

            {pendingTasks.length === 0 && (
              <Text style={styles.allDone}>
                {completedTasks.length > 0 ? 'All tasks complete. Nice work!' : 'No tasks yet. Add your first one below.'}
              </Text>
            )}

            <View style={styles.taskList}>
              {pendingTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onPress={() =>
                    router.push({
                      pathname: '/(military)/pcs/[id]',
                      params: { id: task.id },
                    })
                  }
                />
              ))}
            </View>

            {completedTasks.length > 0 && (
              <TouchableOpacity
                style={styles.completedToggle}
                onPress={() => setShowCompleted((v) => !v)}
                activeOpacity={0.7}
              >
                <Text style={styles.completedToggleText}>Completed ({completedTasks.length})</Text>
                <Ionicons name={showCompleted ? 'chevron-up' : 'chevron-down'} size={16} color={colors.textSecondary} />
              </TouchableOpacity>
            )}

            {showCompleted && (
              <View style={[styles.taskList, styles.completedList]}>
                {completedTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onPress={() =>
                      router.push({
                        pathname: '/(military)/pcs/[id]',
                        params: { id: task.id },
                      })
                    }
                  />
                ))}
              </View>
            )}

            <AddNewTaskButton
              onPress={() => router.push('/(military)/pcs/new-task')}
            />
          </View>
        </>
      )}
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  editMoveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(22, 59, 115, 0.07)',
  },
  editMoveText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.primary,
  },
  setupBtn: {
    marginTop: 12,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: colors.primary,
  },
  setupBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  allDone: {
    fontSize: 13,
    color: colors.textSecondary,
    paddingHorizontal: 16,
  },
  completedToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginHorizontal: 16,
    paddingVertical: 10,
  },
  completedToggleText: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  completedList: {
    opacity: 0.7,
  },
  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primary,
  },
  centerState: {
    paddingHorizontal: 16,
    paddingVertical: 40,
    alignItems: 'center',
    gap: 8,
  },
  errorText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  section: {
    paddingTop: 16,
    gap: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.primary,
    paddingHorizontal: 16,
    marginBottom: 4,
  },
  taskList: {
    paddingHorizontal: 16,
    gap: 10,
  },
});