// src/features/military/properties/components/detail/PropertyImageCarousel.tsx
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SCREEN_WIDTH = Dimensions.get('window').width;
const IMAGE_HEIGHT = 288;

interface PropertyImageCarouselProps {
  images: string[];
  isSaved: boolean;
  onBack: () => void;
  onToggleSave: () => void;
  onReport?: () => void;
}

export function PropertyImageCarousel({
  images,
  isSaved,
  onBack,
  onToggleSave,
  onReport,
}: PropertyImageCarouselProps) {
  const insets = useSafeAreaInsets();
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);

  const total = images.length;

  const handleScroll = (event: any) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / SCREEN_WIDTH);
    if (index !== currentIndex) setCurrentIndex(index);
  };

  const scrollTo = (index: number) => {
    scrollRef.current?.scrollTo({ x: index * SCREEN_WIDTH, animated: true });
  };

  return (
    <View style={styles.container}>
      {/* Images */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.imageScroll}
      >
        {images.map((uri, i) => (
          <Image
            key={i}
            source={{ uri }}
            style={styles.image}
            resizeMode="cover"
          />
        ))}
      </ScrollView>

     {/* Bottom gradient */}
<LinearGradient
  colors={['transparent', 'rgba(0,0,0,0.3)']}
  style={StyleSheet.absoluteFill}
  pointerEvents="none"
/>

      {/* Top nav */}
      <View style={[styles.topNav, { top: insets.top + 8 }]}>
        <Pressable style={styles.navBtn} onPress={onBack}>
          <Ionicons name="chevron-back" size={16} color="#1E2939" />
        </Pressable>
        <View style={styles.topNavRight}>
          <Pressable style={styles.navBtn} onPress={onToggleSave}>
            <Ionicons
              name={isSaved ? 'heart' : 'heart-outline'}
              size={16}
              color={isSaved ? '#FB2C36' : '#1E2939'}
            />
          </Pressable>
          <Pressable style={styles.navBtn}>
            <Ionicons name="share-outline" size={16} color="#1E2939" />
          </Pressable>
          <Pressable style={styles.navBtn} onPress={onReport}>
            <Ionicons name="flag-outline" size={16} color="#1E2939" />
          </Pressable>
        </View>
      </View>

      {/* Pagination dots + counter */}
      <View style={styles.pagination}>
        <View style={styles.dots}>
          {images.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === currentIndex && styles.dotActive]}
            />
          ))}
        </View>
        <Text style={styles.counter}>
          {currentIndex + 1} / {total}
        </Text>
      </View>

      {/* Left arrow */}
      {currentIndex > 0 && (
        <Pressable
          style={styles.leftArrow}
          onPress={() => scrollTo(currentIndex - 1)}
        >
          <View style={styles.arrowCircle}>
            <Ionicons name="chevron-back" size={16} color="#FFFFFF" />
          </View>
        </Pressable>
      )}

      {/* Right arrow */}
      {currentIndex < total - 1 && (
        <Pressable
          style={styles.rightArrow}
          onPress={() => scrollTo(currentIndex + 1)}
        >
          <View style={styles.arrowCircle}>
            <Ionicons name="chevron-forward" size={16} color="#FFFFFF" />
          </View>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH,
    height: IMAGE_HEIGHT,
    backgroundColor: '#C8D8EC',
  },
  imageScroll: {
    width: SCREEN_WIDTH,
    height: IMAGE_HEIGHT,
  },
  image: {
    width: SCREEN_WIDTH,
    height: IMAGE_HEIGHT,
  },
  topNav: {
    position: 'absolute',
    left: 16,
    right: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topNavRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  navBtn: {
    width: 36,
    height: 36,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  pagination: {
    position: 'absolute',
    bottom: 16,
    left: 0,
    right: 0,
    alignItems: 'center',
    gap: 8,
  },
  dots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  dotActive: {
    width: 20,
    backgroundColor: '#FFFFFF',
  },
  counter: {
    fontFamily: 'Inter_500Medium',
    fontSize: 10,
    lineHeight: 15,
    color: 'rgba(255,255,255,0.8)',
  },
  leftArrow: {
    position: 'absolute',
    left: 8,
    top: (IMAGE_HEIGHT - 32) / 2,
  },
  rightArrow: {
    position: 'absolute',
    right: 8,
    top: (IMAGE_HEIGHT - 32) / 2,
  },
  arrowCircle: {
    width: 32,
    height: 32,
    borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});