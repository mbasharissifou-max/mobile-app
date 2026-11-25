// src/features/military/pcs/screens/TaskDetailsScreen.tsx
import { usePullToRefresh } from '@/shared/hooks/usePullToRefresh';
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '@/shared/theme/colors';
import { ScreenWrapper } from '@/shared/components/layout/ScreenWrapper';
import { usePCSDashboard } from '../hooks/usePCSDashboard';
import { useToast } from '@/shared/hooks/useToast';
import { apiErrorMessage } from '@/store/apiError';
import { ConfirmModal } from '@/shared/components/ui/ConfirmModal';
import TaskInfoRow from '../components/TaskInfoRow';
import TaskBadges from '../components/TaskBadges';

export default function TaskDetailsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { allTasks, markCompleted, reopenTask, deleteTask, refetch } = usePCSDashboard();
  const { refreshControl } = usePullToRefresh(refetch);
  const toast = useToast();

  const task = allTasks.find((t) => t.id === id);
  const [descExpanded, setDescExpanded] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [busy, setBusy] = useState(false);

  if (!task) {
    return (
      <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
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

  const handleMarkComplete = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await markCompleted(task.id);
      toast.success('Task Completed!', 'Great job staying on top of your PCS.');
      router.back();
    } catch (e) {
      toast.error('Could not complete task', apiErrorMessage(e, 'Please try again.'));
    } finally {
      setBusy(false);
    }
  };

  const handleReopen = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await reopenTask(task.id);
      toast.success('Task reopened', 'It is back on your to-do list.');
      router.back();
    } catch (e) {
      toast.error('Could not reopen task', apiErrorMessage(e, 'Please try again.'));
    } finally {
      setBusy(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await deleteTask(task.id);
      setShowDeleteModal(false);
      router.back();
    } catch (e) {
      setShowDeleteModal(false);
      toast.error('Could not delete task', apiErrorMessage(e, 'Please try again.'));
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = () => {
    setShowDeleteModal(true);
  };

  const descPreview = (task.description ?? '').slice(0, 120);
  const hasMore = (task.description ?? '').length > 120;

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>

      {/* Scrollable content */}
      <ScrollView
        style={styles.scroll}
        refreshControl={refreshControl}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
             {/* Fixed header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={20} color="#1E3A5F" />
        </TouchableOpacity>
        <Text style={styles.heading}>Task Details</Text>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={() => router.push({ pathname: '/(military)/pcs/new-task', params: { id: task.id } })}
        >
          <Ionicons name="create-outline" size={20} color="#1E3A5F" />
        </TouchableOpacity>
      </View>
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
        
      {/* Fixed footer */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + 8 }]}>
        {task.status !== 'Completed' ? (
          <TouchableOpacity style={[styles.primaryBtn, busy && { opacity: 0.6 }]} onPress={handleMarkComplete} disabled={busy} activeOpacity={0.8}>
            <Text style={styles.primaryBtnText}>Mark as Completed</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={[styles.primaryBtn, busy && { opacity: 0.6 }]} onPress={handleReopen} disabled={busy} activeOpacity={0.8}>
            <Text style={styles.primaryBtnText}>Reopen Task</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete} activeOpacity={0.7}>
          <Ionicons name="trash-outline" size={16} color="#FB2C36" />
          <Text style={styles.deleteBtnText}>Delete Task</Text>
        </TouchableOpacity>
      </View>
      </ScrollView>

      <ConfirmModal
        visible={showDeleteModal}
        title="Delete Task"
        message="Are you sure you want to delete this task? This cannot be undone."
        confirmLabel="Delete Task"
        cancelLabel="Keep Task"
        icon="trash-outline"
        variant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
    fontWeight: '600',
    color: '#99A1AF',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  taskName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A2E',
    lineHeight: 22,
  },
  taskIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(244,180,0,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgesWrapper: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(30,58,95,0.07)',
  },
  sectionTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingTop: 16,
    paddingBottom: 8,
  },
  sectionTitleText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#99A1AF',
    letterSpacing: 0.5,
  },
  descText: {
    fontSize: 14,
    color: '#364153',
    lineHeight: 22,
    paddingBottom: 16,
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
    backgroundColor: 'rgba(30,58,95,0.04)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
  },
  notesText: {
    fontSize: 13,
    color: '#364153',
    lineHeight: 20,
  },
  dividerAccent: {
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(30,58,95,0.06)',
    marginHorizontal: 32,
  },
  footer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    marginBottom: 50,
    gap: 8,
  },
  primaryBtn: {
    backgroundColor: '#1E3A5F',
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    shadowColor: '#1E3A5F',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  deleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(251,44,54,0.2)',
    backgroundColor: 'rgba(251,44,54,0.05)',
  },
  deleteBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FB2C36',
  },
});