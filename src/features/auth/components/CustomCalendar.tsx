import React, { useState, useMemo } from "react";
import { Modal, Pressable, View, Text, TouchableOpacity, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from '../../../shared/theme';

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const DAY_CELL_SIZE = Math.floor((SCREEN_WIDTH - 80) / 7);

interface CustomCalendarProps {
  visible: boolean;
  onClose?: () => void;
  selectedDate: Date | null;
  onSelectDate?: (date: Date) => void;
  minimumDate?: Date | null;
}

export const CustomCalendar = ({
  visible,
  onClose,
  selectedDate,
  onSelectDate,
  minimumDate = new Date(),
}: CustomCalendarProps) => {
  const [currentMonth, setCurrentMonth] = useState(
    selectedDate ? selectedDate.getMonth() : new Date().getMonth()
  );
  const [currentYear, setCurrentYear] = useState(
    selectedDate ? selectedDate.getFullYear() : new Date().getFullYear()
  );

  React.useEffect(() => {
    if (selectedDate && !isNaN(selectedDate.getTime())) {
      setCurrentMonth(selectedDate.getMonth());
      setCurrentYear(selectedDate.getFullYear());
    }
  }, [visible, selectedDate]);

  const monthName = new Date(currentYear, currentMonth).toLocaleString("default", {
    month: "long",
  });

  const daysInMonth = useMemo(() => {
    return new Date(currentYear, currentMonth + 1, 0).getDate();
  }, [currentYear, currentMonth]);

  const firstDayOfWeek = useMemo(() => {
    return new Date(currentYear, currentMonth, 1).getDay();
  }, [currentYear, currentMonth]);

  const isToday = (day: number) => {
    const today = new Date();
    return day === today.getDate() && currentMonth === today.getMonth() && currentYear === today.getFullYear();
  };

  const isSelected = (day: number) => {
    if (!selectedDate) return false;
    return day === selectedDate.getDate() && currentMonth === selectedDate.getMonth() && currentYear === selectedDate.getFullYear();
  };

  const isDisabled = (day: number) => {
    if (!minimumDate) return false;
    const dateToCheck = new Date(currentYear, currentMonth, day);
    return dateToCheck < new Date(minimumDate.getFullYear(), minimumDate.getMonth(), minimumDate.getDate());
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const handleDayPress = (day: number) => {
    if (isDisabled(day)) return;
    onSelectDate?.(new Date(currentYear, currentMonth, day));
    onClose?.();
  };

  const renderDays = () => {
    const days = [];
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(<View key={`empty-${i}`} style={{ width: DAY_CELL_SIZE, height: DAY_CELL_SIZE }} />);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const disabled = isDisabled(day);
      const selected = isSelected(day);
      const today = isToday(day);

      days.push(
        <TouchableOpacity
          key={day}
          activeOpacity={disabled ? 1 : 0.7}
          onPress={() => handleDayPress(day)}
          disabled={disabled}
          className="items-center justify-center"
          style={{ width: DAY_CELL_SIZE, height: DAY_CELL_SIZE }}
        >
          {selected ? (
            <LinearGradient
              colors={[colors.primary, colors.primaryLight]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              className="w-10 h-10 rounded-full items-center justify-center"
              style={{ shadowColor: colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 }}
            >
              <Text className="text-white text-sm font-bold">{day}</Text>
            </LinearGradient>
          ) : (
            <View className="w-10 h-10 rounded-full items-center justify-center border-2 border-transparent"
              style={today && { borderColor: colors.accent }}
            >
              <Text className={`text-sm font-medium ${disabled ? "text-[#D1D5DB]" : "text-[#1E3A5F]"}`}>
                {day}
              </Text>
            </View>
          )}
        </TouchableOpacity>
      );
    }
    return days;
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={() => onClose?.()}
    >
      <Pressable 
        onPress={() => onClose?.()} 
        className="flex-1 justify-end"
        style={{ backgroundColor: 'rgba(30, 58, 95, 0.5)' }}
      >
        <Pressable className="w-full bg-[#F5F7FA] rounded-t-[32px] px-5 pt-6 pb-10" style={{ borderTopLeftRadius: 32, borderTopRightRadius: 32 }}>
          <View className="flex-row justify-between items-center mb-6">
            <Text className="text-lg font-bold text-[#1E3A5F]">Select Date</Text>
            <TouchableOpacity onPress={() => onClose?.()} className="w-8 h-8 rounded-full bg-white items-center justify-center" style={{ elevation: 2, shadowColor: 'rgba(0,0,0,0.05)', shadowOffset: { width: 0, height: 2 }, shadowRadius: 4 }}>
              <Ionicons name="close" size={18} color="#6B7C93" />
            </TouchableOpacity>
          </View>

          <View className="flex-row justify-between items-center mb-6 bg-white rounded-2xl p-3" style={{ elevation: 3, shadowColor: "rgba(30, 58, 95, 0.07)", shadowOffset: { width: 0, height: 2 }, shadowRadius: 12 }}>
            <TouchableOpacity onPress={handlePrevMonth} className="w-9 h-9 rounded-full items-center justify-center" style={{ backgroundColor: 'rgba(30, 58, 95, 0.07)' }}>
              <Ionicons name="chevron-back" size={18} color="#1E3A5F" />
            </TouchableOpacity>
            
            <Text className="text-[15px] font-semibold text-[#1E3A5F] uppercase tracking-wider">
              {monthName} {currentYear}
            </Text>

            <TouchableOpacity onPress={handleNextMonth} className="w-9 h-9 rounded-full items-center justify-center" style={{ backgroundColor: 'rgba(30, 58, 95, 0.07)' }}>
              <Ionicons name="chevron-forward" size={18} color="#1E3A5F" />
            </TouchableOpacity>
          </View>

          <View className="flex-row mb-2">
            {["S", "M", "T", "W", "T", "F", "S"].map((day, index) => (
              <View key={index} className="items-center" style={{ width: DAY_CELL_SIZE }}>
                <Text className="text-[11px] font-bold text-[#6B7C93] uppercase">{day}</Text>
              </View>
            ))}
          </View>

          <View className="flex-row flex-wrap">
            {renderDays()}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};
