import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CustomCalendar } from "./CustomCalendar";

interface DatePickerInputProps {
  label: string;
  value: string;
  showPicker: boolean;
  onOpenPicker: () => void;
  onClosePicker: () => void;
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
}

export const DatePickerInput = ({
  label,
  value,
  showPicker,
  onOpenPicker,
  onClosePicker,
  selectedDate,
  onSelectDate,
}: DatePickerInputProps) => {
  return (
    <View className="w-full">
      <Text className="text-[11px] font-semibold text-[#6B7C93] uppercase tracking-[1.1px] mb-2 px-1">
        {label}
      </Text>
      
      <Pressable 
        onPress={onOpenPicker}
        className="bg-white rounded-2xl"
        style={{
          shadowColor: "rgba(30, 58, 95, 0.07)",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 1,
          shadowRadius: 12,
          elevation: 3,
        }}
      >
        <View className="flex-row items-center p-4">
          <View 
            className="w-9 h-9 rounded-full items-center justify-center"
            style={{ backgroundColor: 'rgba(30, 58, 95, 0.07)' }}
          >
            <Ionicons name="calendar-outline" size={16} color="#1E3A5F" />
          </View>

          <Text className={`flex-1 text-[15px] font-medium ml-3 ${value ? 'text-[#1E3A5F]' : 'text-[#B0BCCC]'}`}>
            {value || 'Select your moving date'}
          </Text>

          <Ionicons name="chevron-down" size={15} color="#B0BCCC" />
        </View>
      </Pressable>

      {/* Custom Calendar Modal */}
      <CustomCalendar
        visible={showPicker}
        onClose={onClosePicker}
        selectedDate={selectedDate}
        onSelectDate={onSelectDate}
        minimumDate={new Date()}
      />
    </View>
  );
};