import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NotificationItem } from "../types/notification.types"

interface Props {
  item: NotificationItem;
}

export const NotificationCard: React.FC<Props> = ({ item }) => {
  return (
    <View style={[styles.cardMargin]}>
      <View style={[styles.cardContainer, item.isNew && styles.cardUnread]}>
        {/* Icon */}
        <View style={styles.iconBox}>
          <Text style={styles.iconText}>{item.icon}</Text>
        </View>

        {/* Content */}
        <View style={[styles.contentContainer, item.isNew && { flex: 240 }]}>
          {/* Header Row */}
          <View style={styles.headerRow}>
            <Text style={[styles.title, item.isNew ? styles.titleUnread : styles.titleRead]}>
              {item.title}
            </Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>

          {/* Description */}
          <Text style={styles.description} numberOfLines={2}>
            {item.description}
          </Text>

          {/* Unread Dot Indicator */}
          {item.isNew && (
            <View style={styles.dotMargin}>
              <View style={styles.unreadDot} />
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardMargin: {
    paddingTop: 12,
  },
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    gap: 12,
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderWidth: 1.17,
    borderColor: 'rgba(255, 255, 255, 0.8)', // Default read border
    shadowColor: 'rgba(22, 59, 115, 0.08)',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 1,
    shadowRadius: 32,
    elevation: 8, // For Android
    borderRadius: 20,
  },
  cardUnread: {
    borderLeftWidth: 3.52,
    borderColor: '#163B73', // Unread border color
  },
  iconBox: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 16,
  },
  iconText: {
    fontSize: 20,
  },
  contentContainer: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    width: '100%',
    gap: 8,
  },
  titleRead: {
    fontWeight: '600',
    color: '#364153',
  },
  titleUnread: {
    fontWeight: '700',
    color: '#0D1B2E',
  },
  title: {
    fontSize: 14,
    lineHeight: 18,
    flexShrink: 1,
  },
  time: {
    fontSize: 11,
    lineHeight: 16,
    color: '#99A1AF',
    fontWeight: '400',
  },
  description: {
    marginTop: 4,
    fontSize: 12,
    lineHeight: 20,
    color: '#6A7282',
    fontWeight: '400',
  },
  dotMargin: {
    marginTop: 4,
  },
  unreadDot: {
    width: 8,
    height: 8,
    backgroundColor: '#163B73',
    borderRadius: 50, // Fully round
  },
});