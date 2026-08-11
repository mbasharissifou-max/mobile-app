// src/features/military/properties/components/detail/TenantReviewsSection.tsx
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SectionBlock } from './SectionBlock';
import type { TenantReview } from '../../types/property.types';

interface TenantReviewsSectionProps {
  reviews: TenantReview[];
}

function ReviewCard({ review }: { review: TenantReview }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        {review.avatarUri ? (
          <Image source={{ uri: review.avatarUri }} style={styles.avatar} />
        ) : (
          <View style={styles.avatarFallback}>
            <Text style={styles.avatarInitials}>
              {review.name.charAt(0).toUpperCase()}
            </Text>
          </View>
        )}

        <View style={styles.meta}>
          <View style={styles.nameRow}>
            <Text style={styles.name}>{review.name}</Text>
            <Text style={styles.date}>{review.date}</Text>
          </View>
          <View style={styles.stars}>
            {[1, 2, 3, 4, 5].map((s) => (
              <Ionicons
                key={s}
                name="star"
                size={12}
                color={s <= review.rating ? '#F4C542' : '#CBD5E1'}
              />
            ))}
          </View>
        </View>
      </View>

      <Text style={styles.text}>{review.text}</Text>
    </View>
  );
}

export function TenantReviewsSection({ reviews }: TenantReviewsSectionProps) {
  if (!reviews?.length) return null;

  return (
    <SectionBlock label="Tenant Reviews" withCard={false}>
      <View style={styles.list}>
        {reviews.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </View>
    </SectionBlock>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: 12,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    gap: 6,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  avatarFallback: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#163B73',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitials: {
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
    color: '#FFFFFF',
  },
  meta: {
    flex: 1,
    gap: 4,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  name: {
    fontFamily: 'Inter_700Bold',
    fontSize: 12,
    lineHeight: 16,
    color: '#101828',
  },
  date: {
    fontFamily: 'Inter_400Regular',
    fontSize: 10,
    lineHeight: 15,
    color: '#99A1AF',
  },
  stars: {
    flexDirection: 'row',
    gap: 2,
  },
  text: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 20,
    color: '#4A5565',
    paddingTop: 6,
  },
});
