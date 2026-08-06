import React from "react";
import { View, Text, Pressable, ActivityIndicator } from "react-native";
import BackgroundContainer from "@//shared/components/ui/BackgroundContainer";
import AuthWrapperContainer from "@//features/auth/components/AuthWrapperContainer";
import { Button } from "@//shared/components/ui/Button";
import { Ionicons } from "@expo/vector-icons";
import { LocationInput } from "@//features/auth/components/LocationInput";
import { DatePickerInput } from "@//features/auth/components/DatePickerInput";
import { useLocationInfo } from "@//features/onboarding/hooks/useLocationInfo";

export default function LocationInfoScreen() {
  const {
    currentLocation,
    setCurrentLocation,
    movingTo,
    setMovingTo,
    movingDate,
    rawMovingDate,
    showDatePicker,
    setShowDatePicker,
    handleSelectDate,
    handleUseCurrentLocation,
    isLocating,
    isLoading,
    handleFinish,
  } = useLocationInfo();

  return (
    <BackgroundContainer scrollable contentPadding={24}>
      {/* Changed from flex-1 justify-center to w-full py-10 to fix Android scroll/touch bugs */}
      <View className="w-full py-10">
        
        {/* Step Indicator */}
        <View className="w-full mb-4 px-1">
          <Text className="text-[11px] font-bold text-[#275DAD] uppercase tracking-[1.1px]">
            Step 2 of 2
          </Text>
        </View>

        {/* Main Card Container */}
        <AuthWrapperContainer style={{ backgroundColor: "#F5F7FA", paddingHorizontal: 20, paddingVertical: 24 }}>
          
          {/* ─── Current Location ─── */}
          <LocationInput
            label="Current Location"
            value={currentLocation}
            onChangeText={setCurrentLocation}
            placeholder="Enter your current city"
            leftIconName="location-outline"
            leftIconBgColor="rgba(244, 180, 0, 0.12)"
            leftIconColor="#F4B400"
            rightIcon={
              <Pressable 
                onPress={handleUseCurrentLocation} 
                className="w-9 h-9 rounded-full items-center justify-center"
                style={{ backgroundColor: 'rgba(30, 58, 95, 0.07)' }}
              >
                {isLocating ? (
                  <ActivityIndicator size="small" color="#1E3A5F" />
                ) : (
                  <Ionicons name="navigate" size={15} color="#1E3A5F" />
                )}
              </Pressable>
            }
            footer={
              <Pressable 
                onPress={handleUseCurrentLocation} 
                className="flex-row items-center py-3 px-4"
                style={{ gap: 8 }}
              >
                <Ionicons name="locate-outline" size={13} color="#F4B400" />
                <Text className="text-[#1E3A5F] font-medium text-[13px]">
                  Use Current Location
                </Text>
              </Pressable>
            }
          />

          {/* ─── Moving To ─── */}
          <View className="mt-5">
            <LocationInput
              label="Moving To"
              value={movingTo}
              onChangeText={setMovingTo}
              placeholder="Search destination city"
              leftIconName="search-outline"
            />
          </View>

          {/* ─── Moving Date ─── */}
          <View className="mt-5">
            <DatePickerInput
              label="Moving Date"
              value={movingDate}
              showPicker={showDatePicker}
              onOpenPicker={() => setShowDatePicker(true)}
              onClosePicker={() => setShowDatePicker(false)}
              selectedDate={rawMovingDate}
              onSelectDate={handleSelectDate}
            />
          </View>

          {/* ─── Finish Setup Button ─── */}
          <View className="mt-6">
            <Button
              title="Finish Setup"
              onPress={handleFinish}
              loading={isLoading}
              className="w-full"
            />
          </View>
        </AuthWrapperContainer>
      </View>
    </BackgroundContainer>
  );
}