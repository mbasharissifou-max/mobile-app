import React, { useState, useRef } from "react";
import { View, Text, ScrollView, Pressable, Dimensions } from "react-native";
import { router } from "expo-router";
import { ScreenWrapper } from "../../../shared/components/layout/ScreenWrapper";
import { Button } from "../../../shared/components/ui/Button";
import { ONBOARDING_DATA } from "../constants/onboarding";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { colors } from '../../../shared/theme';
import { STORAGE_KEYS } from "../../../constants/storageKeys";
import { ROUTES } from "../../../constants/routes";

const { width } = Dimensions.get("window");

export default function OnboardingCarouselScreen() {
  const scrollRef = useRef<ScrollView>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (event: any) => {
    const slideSize = event.nativeEvent.layoutMeasurement.width;
    const index = Math.floor(event.nativeEvent.contentOffset.x / slideSize);
    setActiveIndex(index);
  };

const finishOnboarding = async () => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETE, 'true');
  } catch {
    // Not being able to remember it only means the intro shows again next time.
  }
  router.replace(ROUTES.ONBOARDING.WELCOME);
};
  const handleNext = async () => {
    if (activeIndex < ONBOARDING_DATA.length - 1) {
      scrollRef.current?.scrollTo({ x: (activeIndex + 1) * width, animated: true });
    } else {
      await finishOnboarding();
    }
  };

  const handleSkip = async () => {
    await finishOnboarding();
  };

  const isLastSlide = activeIndex === ONBOARDING_DATA.length - 1;

  return (
    <ScreenWrapper paddingHorizontal={0} safeTop={false} safeBottom={false}>
      {/* Top Header: Pagination Dots & Skip Button */}
      <View className="absolute top-12 left-6 right-6 flex-row justify-between items-center z-10">
        <View className="flex-row">
          {ONBOARDING_DATA.map((_, i) => (
            <View
              key={i}
              className={`h-2 w-2 rounded-full mx-1 ${
                i === activeIndex ? "bg-[#163B73] w-6" : "bg-gray-300"
              }`}
            />
          ))}
        </View>

        <Pressable onPress={handleSkip}>
          <Text className="text-[#163B73] font-semibold text-base">Skip</Text>
        </Pressable>
      </View>

      {/* Carousel */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        className="flex-1"
      >
        {ONBOARDING_DATA.map((slide) => {
          const Illustration = slide.Illustration;
          return (
            <View key={slide.id} style={{ width }} className="h-full items-center justify-center px-8">
              <View className="w-full items-center justify-center">
                <Illustration width={400} height={300} />
              </View>

              <View className="w-full items-center pb-10">
                {slide.subtitle && (
                  <View
                    className="flex-row items-center justify-center mb-4 self-center"
                    style={{
                      backgroundColor: "rgba(22, 59, 115, 0.063)",
                      borderWidth: 1.18,
                      borderColor: "rgba(22, 59, 115, 0.1)",
                      borderRadius: 100,
                      paddingVertical: 6,
                      paddingHorizontal: 14,
                      gap: 8,
                      height: 32.36,
                    }}
                  >
                    <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: colors.accent }} />
                    <Text style={{ fontSize: 14, lineHeight: 18, fontWeight: "600", color: colors.primary }}>
                      {slide.subtitle}
                    </Text>
                  </View>
                )}

                <Text className="text-3xl font-bold text-gray-900 text-center">
                  {slide.title}
                </Text>
                <Text className="text-lg text-gray-500 text-center mt-3">
                  {slide.description}
                </Text>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Footer Controls */}
      <View className="pb-12 px-8">
        <Button
          title={isLastSlide ? "Get Started" : "Next"}
          onPress={handleNext}
          className="w-full"
          icon={<Ionicons name="chevron-forward" size={20} color="white" />}
        />
      </View>
    </ScreenWrapper>
  );
}