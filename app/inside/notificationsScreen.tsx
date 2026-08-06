import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient'; // Ensure you have expo-linear-gradient installed
import { NotificationSection } from '../../src/features/military/today/notifications/NotificationSection';
import { NotificationSection as SectionType } from '../../src/features/military/today/notifications/notification_types';

// Mock Data
const mockData: SectionType[] = [
  {
    title: 'Today',
    data: [
      { id: '1', icon: '💬', title: 'Your landlord replied', description: 'Sarah replied to your inquiry about the Lakewood unit.', time: '2m ago', isNew: true },
      { id: '2', icon: '✅', title: 'Property Verified', description: 'Stonegate Manor has been officially verified by HomeSnap.', time: '1h ago', isNew: true },
      { id: '3', icon: '📋', title: 'PCS Checklist Reminder', description: 'You have 6 tasks remaining. Complete them before you move.', time: '3h ago', isNew: false },
      { id: '4', icon: '⚡', title: 'Utility Setup Available', description: 'CPS Energy is now available in your new ZIP code.', time: '5h ago', isNew: true },
      { id: '5', icon: '💼', title: 'New Spouse Job Posted', description: '3 new positions matching your profile in San Antonio.', time: '6h ago', isNew: false },
    ]
  },
  {
    title: 'Yesterday',
    data: [
      { id: '6', icon: '🏠', title: 'New Listing Alert', description: 'A new 4BR home near Fort Sam Houston matches your criteria.', time: 'Yesterday', isNew: false },
      { id: '7', icon: '🤖', title: 'AI Summary Ready', description: 'Your weekly relocation summary is ready to view.', time: 'Yesterday', isNew: false },
    ]
  },
  {
    title: 'Last Week',
    data: [
      { id: '8', icon: '💰', title: 'BAH Updated', description: 'Your BAH rate for San Antonio has been updated for 2024.', time: 'Mon', isNew: false },
      { id: '9', icon: '🏫', title: 'School Information', description: 'North East ISD enrollment period opens next month.', time: 'Sun', isNew: false },
    ]
  }
];

const NotificationsScreen: React.FC = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={['#FAFBFC', '#EEF4FF', '#F5F7FA']}
        locations={[0.08, 0.54, 0.91]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }} // 160deg angle approximation
        style={styles.gradientBackground}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton}>
            {/* Replace with actual Back Arrow Icon */}
            <View style={styles.backIconPlaceholder} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notifications</Text>
          <View style={{ width: 40 }} /> // Spacer for centering
        </View>

        {/* List */}
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {mockData.map((section) => (
            <NotificationSection key={section.title} section={section} />
          ))}
        </ScrollView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FAFBFC', // Fallback
  },
  gradientBackground: {
    flex: 1,
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    width: '100%',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderWidth: 1.17,
    borderColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  backIconPlaceholder: {
    width: 20,
    height: 20,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderColor: '#163B73',
    transform: [{ rotate: '-45deg' }],
    marginLeft: 4, // Optical centering adjustment
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0D1B2E',
    lineHeight: 30,
  },
  scrollContent: {
    paddingBottom: 40, // Bottom spacing
  },
});