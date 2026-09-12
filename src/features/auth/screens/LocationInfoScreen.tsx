import React from "react";
import { View, Text, Pressable, ActivityIndicator } from "react-native";
import { ScreenWrapper } from "../../../shared/components/layout/ScreenWrapper";
import { AuthWrapperContainer } from "../components/AuthWrapperContainer";
import { Button } from "../../../shared/components/ui/Button";
import { Ionicons } from "@expo/vector-icons";
import { PlaceAutocompleteInput } from "../components/PlaceAutocompleteInput";
import { DatePickerInput } from "../components/DatePickerInput";
import { useLocationInfo } from "../hooks/useLocationInfo";
import { useChangeRole } from "../hooks/useChangeRole";

export default function LocationInfoScreen() {
  const {
    currentLocation,
    setCurrentLocation,
    handleSelectCurrent,
    isResolvingCurrent,
    movingTo,
    setMovingTo,
    handleSelectDestination,
    isResolvingDestination,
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

  const { handleChangeRole, isChangingRole } = useChangeRole();

  return (
    <ScreenWrapper scrollable contentPadding={24} safeTop={false} safeBottom={false}>
      <View className="w-full py-10">
        <View className="w-full mb-4 px-1">
          <Text className="text-[11px] font-bold text-primary-light uppercase tracking-[1.1px]">
            Step 2 of 2
          </Text>
        </View>

        <AuthWrapperContainer style={{ backgroundColor: "#F5F7FA", paddingHorizontal: 20, paddingVertical: 24 }}>
          <PlaceAutocompleteInput
            label="Current Location"
            value={currentLocation}
            onChangeText={setCurrentLocation}
            onSelectPlace={handleSelectCurrent}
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
                {isLocating || isResolvingCurrent ? (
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
                <Text className="text-primary font-medium text-[13px]">
                  Use Current Location
                </Text>
              </Pressable>
            }
          />

          <View className="mt-5">
            <PlaceAutocompleteInput
              label="Moving To"
              value={movingTo}
              onChangeText={setMovingTo}
              onSelectPlace={handleSelectDestination}
              placeholder="Search destination city"
              leftIconName="search-outline"
              rightIcon={
                isResolvingDestination ? (
                  <ActivityIndicator size="small" color="#1E3A5F" />
                ) : undefined
              }
            />
          </View>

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

          <View className="mt-6">
            <Button
              title="Finish Setup"
              onPress={handleFinish}
              loading={isLoading}
              className="w-full"
            />
          </View>
        </AuthWrapperContainer>

        <Pressable
          onPress={handleChangeRole}
          disabled={isChangingRole}
          className="mt-6 items-center"
          hitSlop={8}
        >
          <Text className="text-[13px] font-medium text-[#6B7280] underline">
            {isChangingRole ? 'Changing...' : 'Change Role'}
          </Text>
        </Pressable>
      </View>
    </ScreenWrapper>
  );
}