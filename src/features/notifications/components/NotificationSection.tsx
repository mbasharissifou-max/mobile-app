import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NotificationSection as SectionType } from '../types/notification.types';
import { NotificationCard } from './NotificationCard';

interface Props {
  section: SectionType;
}

export const NotificationSection: React.FC<Props> = ({ section }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>{section.title}</Text>
      
      {section.data.map((item) => (
        <NotificationCard key={item.id} item={item} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingBottom: 12,
    width: '100%',
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    lineHeight: 18,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: '#99A1AF',
    marginTop: 16, // Space before section header
  },
});