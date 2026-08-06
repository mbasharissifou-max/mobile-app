import React, { useState } from "react";
import { View, Text, ScrollView, Pressable, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { FEATURED_PROPERTIES } from "../constants/dashboardData";
import { Property, IoniconName } from "../types/dashboard";
import { Button } from "@//shared/components/ui/Button";
import Image from "@//shared/components/ui/Image";

const StatItem = ({ icon, label, sc }: { icon: IoniconName; label: string; sc: number }) => (
  <View className="flex-row items-center" style={{ gap: 4 * sc }}>
    <Ionicons name={icon} size={11.99 * sc} color="#6A7282" />
    <Text className="text-[#6A7282]" style={{ fontSize: 11 * sc, lineHeight: 16 * sc }}>{label}</Text>
  </View>
);

const PropertyCard = ({ prop, sc }: { prop: Property; sc: number }) => {
  const s = (v: number) => v * sc;
  const [isLiked, setIsLiked] = useState(false);
  
  const glass = {
    borderWidth: 1.17, 
    borderColor: "rgba(255,255,255,0.8)",
    backgroundColor: "rgba(255,255,255,0.7)",
    boxShadow: "0px 8px 32px rgba(22,59,115,0.08)",
  };

  return (
    <Pressable style={{ width: s(229.98), height: s(292.25), borderRadius: s(24), overflow: "hidden", ...glass }}>
      {/* Image Section */}
      <View style={{ height: s(139.99) }}>
        {prop.image ? (
          <Image 
            source={prop.image} 
            className="absolute inset-0" 
          />
        ) : (
          <View className="absolute inset-0" style={{ backgroundColor: prop.id === "1" ? "#1a2744" : prop.id === "2" ? "#8BAEC4" : "#2D4A6F" }} />
        )}

        <LinearGradient 
          colors={["rgba(0,0,0,0)", "rgba(0,0,0,0.3)"]} 
          start={{ x: 0.5, y: 0 }} 
          end={{ x: 0.5, y: 1 }} 
          locations={[0.5, 1]} 
          className="absolute inset-0" 
        />

        {/* Verified Badge */}
        {prop.verified && (
          <View 
            className="absolute flex-row items-center" 
            style={{ 
              width: s(71.98), 
              left: s(11.99), 
              top: s(11.99), 
              height: s(23), 
              paddingHorizontal: s(8), 
              paddingVertical: s(4), 
              gap: s(4), 
              backgroundColor: "rgba(22,59,115,0.85)", 
              borderRadius: 100 
            }}
          >
            {/* Changed from "checkmark" to "star" */}
            <Ionicons name="star" size={s(13.98)} color="#FFFFFF" />
            <Text className="text-white font-semibold" style={{ fontSize: s(10), lineHeight: s(15) }}>Verified</Text>
          </View>
        )}

        {/* Heart Button - Toggles on press */}
        <Pressable 
          className="absolute items-center justify-center" 
          style={{ 
            left: s(183.67), 
            top: s(11.99), 
            width: s(31.98), 
            height: s(31.98), 
            backgroundColor: "rgba(0,0,0,0.3)", 
            borderRadius: 100 
          }}
          onPress={() => setIsLiked(!isLiked)}
        >
          <Ionicons 
            name={isLiked ? "heart" : "heart-outline"} 
            size={s(18)} 
            color={isLiked ? "#EF4444" : "#FFFFFF"} 
          />
        </Pressable>

        <Text className="absolute text-white font-bold" style={{ left: s(11.99), top: s(101.01), fontSize: s(18), lineHeight: s(27) }}>
          {prop.price}<Text style={{ fontSize: s(11), fontWeight: "400", color: "rgba(255,255,255,0.8)" }}>/mo</Text>
        </Text>
      </View>

      {/* Info Section */}
      <View className="flex-1 flex-col justify-between" style={{ padding: s(16) }}>
        <Text className="text-[#0D1B2E] font-bold" style={{ fontSize: s(14), lineHeight: s(21) }}>{prop.name}</Text>

        <View className="flex-row items-center" style={{ paddingTop: s(4), gap: s(4) }}>
          <Ionicons name="location-outline" size={s(11.99)} color="#6A7282" />
          <Text className="text-[#6A7282]" style={{ fontSize: s(11), lineHeight: s(16) }}>{prop.location}</Text>
        </View>

        <View className="flex-row items-center" style={{ paddingVertical: s(12), gap: s(12) }}>
          <StatItem icon="bed-outline" label={prop.beds} sc={sc} />
          <StatItem icon="water-outline" label={prop.baths} sc={sc} />
          <StatItem icon="navigate-outline" label={prop.distance} sc={sc} />
        </View>

        <Button 
          title="View Details" 
          onPress={() => {}} 
          style={{ 
            height: 40 * sc, 
            borderRadius: 14 * sc, 
            shadowOpacity: 0, 
            elevation: 0
          }} 
          textStyle={{ 
            fontSize: 14 * sc, 
            lineHeight: 18 * sc, 
            fontWeight: "600" 
          }} 
        />
      </View>
    </Pressable>
  );
};

export const FeaturedProperties = () => {
  const { width } = useWindowDimensions();
  const sc = width / 393;
  const s = (v: number) => v * sc;

  return (
    <View className="w-full items-start" style={{ paddingTop: s(20) }}>
      <View className="flex-row justify-between items-center w-full" style={{ paddingHorizontal: s(20), height: s(26) }}>
        <Text className="text-[#0D1B2E] font-bold" style={{ fontSize: s(17), lineHeight: s(26) }}>Featured Properties</Text>
        <Pressable><Text className="text-[#275DAD] font-semibold text-center" style={{ fontSize: s(13), lineHeight: s(20) }}>See All</Text></Pressable>
      </View>
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false} 
        contentContainerStyle={{ paddingTop: s(12), paddingHorizontal: s(20), paddingBottom: s(8), gap: s(16), alignItems: "flex-start" }}
      >
        {FEATURED_PROPERTIES.map((prop) => <PropertyCard key={prop.id} prop={prop} sc={sc} />)}
      </ScrollView>
    </View>
  );
};