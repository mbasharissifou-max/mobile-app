// src/features/military/pcs/screens/TaskDetailsScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/shared/theme/colors';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { usePCSDashboard } from '../hooks/usePCSDashboard';
import TaskInfoRow from '../components/TaskInfoRow';
import TaskBadges from '../components/TaskBadges';

export default function TaskDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { allTasks, markCompleted, deleteTask } = usePCSDashboard();

  const task = allTasks.find((t) => t.id === id);
  const [descExpanded, setDescExpanded] = useState(false);

  if (!task) {
    return (
      <ScreenWrapper paddingHorizontal={0} safeTop={false}>
        <Text style={{ padding: 20, color: colors.textSecondary }}>Task not found.</Text>
      </ScreenWrapper>
    );
  }

  const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

  const handleMarkComplete = () => {
    markCompleted(task.id);
    router.back();
  };

  const handleDelete = () => {
    Alert.alert('Delete Task', 'Are you sure you want to delete this task?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => { deleteTask(task.id); router.back(); },
      },
    ]);
  };

  const descPreview = (task.description ?? '').slice(0, 120);
  const hasMore = (task.description ?? '').length > 120;

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false}>
      {/* Fixed header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color="#1E3A5F" />
        </TouchableOpacity>
        <Text style={styles.heading}>Task Details</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Scrollable content */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Card 1: Main info ── */}
        <View style={styles.card}>
          <View style={styles.taskHeader}>
            <View style={styles.taskHeaderLeft}>
              <Text style={styles.taskNameLabel}>TASK NAME</Text>
              <Text style={styles.taskName}>{task.name}</Text>
            </View>
            <View style={styles.taskIcon}>
              <Ionicons name="list" size={24} color="#F4B400" />
            </View>
          </View>

          <View style={styles.badgesWrapper}>
            <TaskBadges task={task} />
          </View>

          <TaskInfoRow
            icon="calendar-outline"
            label="Due Date"
            value={formatDate(task.dueDate)}
          />
          <TaskInfoRow
            icon="notifications-outline"
            label="Reminder"
            value={task.reminder || 'None'}
          />
          <TaskInfoRow
            icon="time-outline"
            label="Created"
            value={formatDate(task.createdAt)}
            showDivider={false}
          />
        </View>

        {/* ── Card 2: Description ── */}
        {!!task.description && (
          <View style={styles.card}>
            <View style={styles.sectionTitle}>
              <Ionicons name="document-text-outline" size={16} color="#F4B400" />
              <Text style={styles.sectionTitleText}>DESCRIPTION</Text>
            </View>
            <Text style={styles.descText}>
              {descExpanded
                ? task.description
                : descPreview + (hasMore && !descExpanded ? '...' : '')}
            </Text>
            {hasMore && (
              <TouchableOpacity
                style={styles.readMoreBtn}
                onPress={() => setDescExpanded((v) => !v)}
              >
                <Text style={styles.readMoreText}>
                  {descExpanded ? 'Show Less' : 'Read More'}
                </Text>
                <Ionicons
                  name={descExpanded ? 'chevron-up' : 'chevron-forward'}
                  size={12}
                  color="#1E3A5F"
                />
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* ── Card 3: Notes ── */}
        {!!task.notes && (
          <View style={styles.card}>
            <View style={styles.sectionTitle}>
              <Ionicons name="document-outline" size={16} color="#F4B400" />
              <Text style={styles.sectionTitleText}>NOTES</Text>
            </View>
            <View style={styles.notesBox}>
              <Text style={styles.notesText}>{task.notes}</Text>
            </View>
          </View>
        )}

        <View style={styles.dividerAccent} />
      </ScrollView>

      {/* Fixed footer */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 8 }]}>
        {task.status !== 'Completed' && (
          <TouchableOpacity style={styles.primaryBtn} onPress={handleMarkComplete} activeOpacity={0.8}>
            <Text style={styles.primaryBtnText}>Mark as Completed</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete} activeOpacity={0.7}>
          <Ionicons name="trash-outline" size={16} color="#FB2C36" />
          <Text style={styles.deleteBtnText}>Delete Task</Text>
        </TouchableOpacity>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: 'rgba(30,58,95,0.1)',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  heading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A2E',
    letterSpacing: -0.4,
  },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 16,
    gap: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(30,58,95,0.06)',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
    paddingHorizontal: 16,
    paddingVertical: 0,
  },
  taskHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(30,58,95,0.07)',
    gap: 12,
  },
  taskHeaderLeft: { flex: 1 },
  taskNameLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: '#6B7A99',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  taskName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A2E',
    lineHeight: 22,
  },
  taskIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(244,180,0,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  badgesWrapper: {
    paddingVertical: 12,
  },
  sectionTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingTop: 16,
    paddingBottom: 4,
  },
  sectionTitleText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E3A5F',
    letterSpacing: 0.7,
    textTransform: 'uppercase',
  },
  descText: {
    fontSize: 14,
    color: '#3D4A5C',
    lineHeight: 23,
    paddingVertical: 8,
  },
  readMoreBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingBottom: 16,
  },
  readMoreText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1E3A5F',
  },
  notesBox: {
    backgroundColor: '#F5F6FA',
    borderWidth: 1,
    borderColor: 'rgba(30,58,95,0.07)',
    borderRadius: 14,
    padding: 12,
    marginBottom: 16,
    marginTop: 8,
  },
  notesText: {
    fontSize: 14,
    color: '#3D4A5C',
    lineHeight: 23,
  },
  dividerAccent: {
    height: 1,
    backgroundColor: 'rgba(244,180,0,0.4)',
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    gap: 8,
  },
  primaryBtn: {
    backgroundColor: '#1E3A5F',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  primaryBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
    letterSpacing: 0.35,
  },
  deleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 8,
  },
  deleteBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FB2C36',
  },
});
