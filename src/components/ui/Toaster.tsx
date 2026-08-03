// components/ui/Toaster.tsx
import React, { useEffect, useState } from "react";
import { View, Text, StatusBar, Platform, Pressable } from "react-native";
import Animated, {
  SlideInDown,
  SlideOutUp,
  Easing,
} from "react-native-reanimated";
import { SymbolView } from "expo-symbols";
import { toastEmitter, ToastData, ToastType } from "../../../utils/toast";

// Rich, deep background colors for each type + Vibrant Icon Colors
const toastConfig: Record<
  ToastType,
  { 
    // Cast the string to the exact type expo-symbols expects
    sfSymbol: React.ComponentProps<typeof SymbolView>["name"]; 
    fallback: string; 
    iconColor: string; 
    bgClass: string 
  }
> = {
  success: { 
    sfSymbol: "checkmark.circle.fill", 
    fallback: "✓", 
    iconColor: "#30D158", 
    bgClass: "bg-[#1A1A1A]" 
  }, 
  error: { 
    sfSymbol: "xmark.octagon.fill", 
    fallback: "✕", 
    iconColor: "#FF453A", 
    bgClass: "bg-[#2A1212]" 
  },   
  info: { 
    sfSymbol: "info.circle.fill", 
    fallback: "ℹ", 
    iconColor: "#0A84FF", 
    bgClass: "bg-[#0A1929]" 
  },    
  warning: { 
    sfSymbol: "exclamationmark.triangle.fill", 
    fallback: "!", 
    iconColor: "#FFD60A", 
    bgClass: "bg-[#2A2410]" 
  }, 
};

// Authentic iOS Animation Curve (Apple's easeBez)
const iosCurve = Easing.bezier(0.25, 0.1, 0.25, 1);

export const Toaster = () => {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  useEffect(() => {
    const unsubscribe = toastEmitter.subscribe((currentToasts) => {
      setToasts((prev) => {
        if (prev.length === currentToasts.length && prev[0]?.id === currentToasts[0]?.id) {
          return prev;
        }
        return currentToasts;
      });
    });
    return unsubscribe;
  }, []);

  const topOffset = Platform.OS === "android" 
    ? (StatusBar.currentHeight ?? 24) + 20 
    : 70;

  return (
    <View className="absolute inset-0 z-[9999] pointer-events-none">
      <View 
        style={{ marginTop: topOffset }} 
        className="w-full items-center px-4 gap-3"
      >
        {toasts.map((t) => {
          const config = toastConfig[t.type];

          return (
            <Animated.View
              key={t.id}
              entering={SlideInDown.duration(450).withInitialValues({ originY: -50 }).easing(iosCurve)}
              exiting={SlideOutUp.duration(450).easing(iosCurve)}
              className={`w-[340px] rounded-[14px] overflow-hidden border border-white/10 ${config.bgClass}`}
              // Shadow needs to be inline for consistent cross-platform elevation
              style={{
                shadowColor: "#000",
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.3,
                shadowRadius: 16,
                elevation: 12,
              }}
            >
              <Pressable
                onPressIn={() => toastEmitter.pause(t.id)}
                onPressOut={() => toastEmitter.resume(t.id)}
                className="flex-row items-center py-3 px-3.5 gap-3"
              >
                {/* Icon Wrapper */}
                <View 
                  className="w-7 h-7 rounded-full items-center justify-center"
                  style={{ backgroundColor: `${config.iconColor}25` }}
                >
                  {Platform.OS === 'ios' ? (
                    <SymbolView
                      name={config.sfSymbol}
                      size={18}
                      tintColor={config.iconColor}
                      style={{ height: 18, width: 18 }}
                    />
                  ) : (
                    <Text 
                      className="text-sm font-black text-center"
                      style={{ color: config.iconColor, includeFontPadding: false }}
                    >
                      {config.fallback}
                    </Text>
                  )}
                </View>

                {/* Text Content */}
                <View className="flex-1 items-start">
                  <Text 
                    className="text-white text-[14px] font-semibold tracking-tight" 
                    numberOfLines={1}
                  >
                    {t.title}
                  </Text>
                  {t.message && (
                    <Text 
                      className="text-gray-300 text-[12px] font-normal mt-0.5 tracking-tight" 
                      numberOfLines={2}
                    >
                      {t.message}
                    </Text>
                  )}
                </View>
              </Pressable>
            </Animated.View>
          );
        })}
      </View>
    </View>
  );
};