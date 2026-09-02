import React from "react";
import { View, Pressable, Image } from "react-native";
import { Svg, Rect, Path, Mask, Defs, LinearGradient, Stop, G, ClipPath } from "react-native-svg";
import { colors } from '../../../shared/theme';

interface AvatarPickerProps {
  onPress?: () => void;
  imageUri?: string | null;
  className?: string;
}

export const AvatarPicker = ({ onPress, imageUri, className = "" }: AvatarPickerProps) => {
  return (
    <View className={`items-center justify-center my-2 ${className}`}>
      <Pressable onPress={onPress} className="relative active:opacity-80">
        {imageUri ? (
          // Picked photo — same 75x75 footprint, clipped to match the
          // rounded-square shape used by the placeholder SVG below.
          <Image
            source={{ uri: imageUri }}
            style={{ width: 75, height: 75, borderRadius: 24 }}
          />
        ) : (
          <Svg width="75" height="75" viewBox="0 0 75 75" fill="none">
            <Mask id="path-1-inside" fill="white">
              <Path d="M0 24C0 10.7452 10.7452 0 24 0H47.9851C61.2399 0 71.9851 10.7452 71.9851 24V47.9851C71.9851 61.2399 61.2399 71.9851 47.9851 71.9851H24C10.7452 71.9851 0 61.2399 0 47.9851V24Z" />
            </Mask>

            {/* Main Background with Linear Gradient */}
            <Path
              d="M0 24C0 10.7452 10.7452 0 24 0H47.9851C61.2399 0 71.9851 10.7452 71.9851 24V47.9851C71.9851 61.2399 61.2399 71.9851 47.9851 71.9851H24C10.7452 71.9851 0 61.2399 0 47.9851V24Z"
              fill="url(#paint0_linear)"
            />

            {/* Dashed Border Overlay */}
            <Rect
              x="0.6"
              y="0.6"
              width="70.785"
              height="70.785"
              rx="23.4"
              stroke={colors.primary}
              strokeOpacity="0.35"
              strokeWidth="1.2"
              strokeDasharray="4 3"
              fill="none"
            />

            {/* User Placeholder Icon */}
            <G opacity="0.45">
              <Path
                d="M44.1553 46.4877V44.1554C44.1553 42.9183 43.6639 41.7319 42.7891 40.8571C41.9144 39.9823 40.7279 39.4909 39.4908 39.4909H32.4941C31.257 39.4909 30.0706 39.9823 29.1958 40.8571C28.321 41.7319 27.8296 42.9183 27.8296 44.1554V46.4877"
                stroke={colors.primary}
                strokeWidth="2.33225"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <Path
                d="M35.9926 34.8264C38.5688 34.8264 40.6571 32.738 40.6571 30.1619C40.6571 27.5858 38.5688 25.4974 35.9926 25.4974C33.4165 25.4974 31.3281 27.5858 31.3281 30.1619C31.3281 32.738 33.4165 34.8264 35.9926 34.8264Z"
                stroke={colors.primary}
                strokeWidth="2.33225"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </G>

            {/* Badge Background */}
            <Path
              d="M50.9949 58.9948C50.9949 54.5765 54.5766 50.9948 58.9949 50.9948H66.9837C71.402 50.9948 74.9837 54.5765 74.9837 58.9948V66.9837C74.9837 71.4019 71.402 74.9837 66.9837 74.9837H58.9949C54.5766 74.9837 50.9949 71.4019 50.9949 66.9837V58.9948Z"
              fill="url(#paint1_linear)"
            />

            {/* Badge White Border */}
            <Rect
              x="51.9949"
              y="51.9948"
              width="21.9888"
              height="21.9888"
              rx="6.8"
              stroke="white"
              strokeWidth="2"
              fill="none"
            />

            {/* Plus Icon inside Badge */}
            <G clipPath="url(#clip0)">
              <Path
                d="M62.9894 58.9911V66.9874M58.9912 62.9892H66.9875"
                stroke="white"
                strokeWidth="1.99907"
                strokeLinecap="round"
              />
            </G>

            {/* Gradients and Clips */}
            <Defs>
              <LinearGradient id="paint0_linear" x1="0" y1="0" x2="71.9851" y2="71.9851" gradientUnits="userSpaceOnUse">
                <Stop stopColor={colors.primary} stopOpacity="0.08" />
                <Stop offset="1" stopColor={colors.primaryLight} stopOpacity="0.08" />
              </LinearGradient>
              <LinearGradient id="paint1_linear" x1="50.9949" y1="50.9948" x2="74.9837" y2="74.9837" gradientUnits="userSpaceOnUse">
                <Stop stopColor={colors.primary} />
                <Stop offset="1" stopColor={colors.primaryLight} />
              </LinearGradient>
              <ClipPath id="clip0">
                <Rect width="9.99535" height="9.99535" fill="white" x="57.9917" y="57.9916" />
              </ClipPath>
            </Defs>
          </Svg>
        )}

        {imageUri && (
          // Small "edit" badge overlay so it's still obvious the photo is tappable
          <View
            className="absolute items-center justify-center"
            style={{
              right: -2,
              bottom: -2,
              width: 24,
              height: 24,
              borderRadius: 8,
              backgroundColor: colors.primary,
              borderWidth: 2,
              borderColor: 'white',
            }}
          >
            <Svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <Path d="M5 0V10M0 5H10" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
            </Svg>
          </View>
        )}
      </Pressable>
    </View>
  );
};