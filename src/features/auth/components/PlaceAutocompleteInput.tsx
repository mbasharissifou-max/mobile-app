// src/features/auth/components/PlaceAutocompleteInput.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, ActivityIndicator, Pressable, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDebounce } from '../../../shared/hooks/useDebounce';
import { fetchPlaceSuggestions, PlaceSuggestion } from '../../../services/googlePlaces';

interface PlaceAutocompleteInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  onSelectPlace: (suggestion: PlaceSuggestion) => void;
  placeholder: string;
  leftIconName: keyof typeof Ionicons.glyphMap;
  leftIconBgColor?: string;
  leftIconColor?: string;
  rightIcon?: React.ReactNode;
  footer?: React.ReactNode;
}

export const PlaceAutocompleteInput = ({
  label,
  value,
  onChangeText,
  onSelectPlace,
  placeholder,
  leftIconName,
  leftIconBgColor = 'rgba(30, 58, 95, 0.07)',
  leftIconColor = '#1E3A5F',
  rightIcon,
  footer,
}: PlaceAutocompleteInputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const debouncedValue = useDebounce(value, 350);

  useEffect(() => {
    let cancelled = false;

    if (!isFocused || debouncedValue.trim().length < 2) {
      setSuggestions([]);
      return;
    }

    setIsSearching(true);
    fetchPlaceSuggestions(debouncedValue)
      .then((results) => {
        if (!cancelled) setSuggestions(results);
      })
      .catch(() => {
        if (!cancelled) setSuggestions([]);
      })
      .finally(() => {
        if (!cancelled) setIsSearching(false);
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedValue, isFocused]);

  const handleSelect = (suggestion: PlaceSuggestion) => {
    onChangeText(suggestion.description);
    setSuggestions([]);
    setIsFocused(false);
    onSelectPlace(suggestion);
  };

  const showDropdown = isFocused && (isSearching || suggestions.length > 0);

  return (
    <View className="w-full" style={{ zIndex: 10 }}>
      <Text className="text-[11px] font-semibold text-[#6B7C93] uppercase tracking-[1.1px] mb-2 px-1">
        {label}
      </Text>

      <View
        className="bg-white rounded-2xl overflow-hidden"
        style={{
          shadowColor: 'rgba(30, 58, 95, 0.07)',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 1,
          shadowRadius: 12,
          elevation: 3,
        }}
      >
        <View className="flex-row items-center p-4">
          <View
            className="w-9 h-9 rounded-full items-center justify-center"
            style={{ backgroundColor: leftIconBgColor }}
          >
            <Ionicons name={leftIconName} size={16} color={leftIconColor} />
          </View>

          <TextInput
            value={value}
            onChangeText={onChangeText}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 150)}
            placeholder={placeholder}
            placeholderTextColor="#B0BCCC"
            className="flex-1 text-[15px] font-medium text-[#1E3A5F] mx-3"
          />

          {isSearching ? <ActivityIndicator size="small" color="#1E3A5F" /> : rightIcon}
        </View>

        {footer && (
          <>
            <View
              className="w-full h-px"
              style={{ backgroundColor: 'rgba(30, 58, 95, 0.07)', marginHorizontal: 16 }}
            />
            {footer}
          </>
        )}
      </View>

      {showDropdown && suggestions.length > 0 && (
        <View
          className="bg-white rounded-2xl mt-2 overflow-hidden"
          style={{
            shadowColor: 'rgba(30, 58, 95, 0.1)',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 1,
            shadowRadius: 16,
            elevation: 6,
            maxHeight: 220,
          }}
        >
          {/* Small, bounded list (a handful of city suggestions) — a plain
              ScrollView + map avoids nesting a VirtualizedList inside the
              screen's outer ScrollView, which RN warns about and which can
              break windowing/scroll behavior. */}
          <ScrollView keyboardShouldPersistTaps="handled" nestedScrollEnabled>
            {suggestions.map((item, index) => (
              <React.Fragment key={item.placeId}>
                {index > 0 && (
                  <View className="h-px mx-4" style={{ backgroundColor: 'rgba(30, 58, 95, 0.06)' }} />
                )}
                <Pressable onPress={() => handleSelect(item)} className="flex-row items-center px-4 py-3">
                  <Ionicons name="location-outline" size={16} color="#6B7C93" />
                  <View className="ml-3 flex-1">
                    <Text className="text-[14px] font-semibold text-[#1E3A5F]" numberOfLines={1}>
                      {item.mainText}
                    </Text>
                    {!!item.secondaryText && (
                      <Text className="text-[12px] text-[#6B7C93]" numberOfLines={1}>
                        {item.secondaryText}
                      </Text>
                    )}
                  </View>
                </Pressable>
              </React.Fragment>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
};