// src/features/military/pcs/screens/PCSDashboardScreen.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { colors } from '@/shared/theme/colors';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { usePCSDashboard } from '../hooks/usePCSDashboard';
import MoveProgressCard from '../components/MoveProgressCard';
import TaskCard from '../components/TaskCard';
import AddNewTaskButton from '../components/AddNewTaskButton';

export default function PCSDashboardScreen() {
  const router = useRouter();
  const { currentMove, pendingTasks } = usePCSDashboard();

  return (
    <ScreenWrapper scrollable paddingHorizontal={0} contentPadding={0} safeTop={false} safeBottom={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.heading}>PCS Dashboard</Text>
      </View>

      {/* Progress card */}
      <MoveProgressCard move={currentMove} />

      {/* Upcoming tasks */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Upcoming Tasks</Text>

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

        <AddNewTaskButton
          onPress={() => router.push('/(military)/pcs/new-task')}
        />
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primary,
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
