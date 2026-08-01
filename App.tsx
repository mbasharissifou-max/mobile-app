// App.tsx
import { View, Text, Pressable, ScrollView, StatusBar, Platform } from "react-native";
import { Toaster } from "./components/ui/Toaster";
import { toastSuccess, toastError, toastInfo, toastWarning } from "./utils/toast";
import BackgroundContainer from "./components/ui/BackgroundContainer";

export default function App() {
  return (
    <>
      {/* ✅ Global Status Bar Config */}
      <StatusBar 
        translucent 
        backgroundColor="transparent" 
        barStyle="dark-content" 
      />

      <BackgroundContainer>
        <ScrollView 
          className="flex-1 bg-transparent"
          contentContainerStyle={{ 
            flexGrow: 1, 
            padding: 24,
            // Add top padding on iOS so the text doesn't hide behind the transparent status bar
            paddingTop: Platform.OS === 'ios' ? 50 : 24, 
          }}
        >
          <Text className="text-xl font-bold mb-6 text-gray-900">Toast Tests</Text>

          <Pressable 
            onPress={() => toastSuccess("Email Verified", "Thank you for verifying your email!")}
            className="bg-green-500 p-4 rounded-xl mb-4 active:opacity-70"
          >
            <Text className="text-white font-bold text-center">Success</Text>
          </Pressable>

          <Pressable 
            onPress={() => toastError("Action Failed", "Could not complete the request.")}
            className="bg-red-500 p-4 rounded-xl mb-4 active:opacity-70"
          >
            <Text className="text-white font-bold text-center">Error</Text>
          </Pressable>

          <Pressable 
            onPress={() => toastWarning("Warning", "This action cannot be undone.")}
            className="bg-yellow-500 p-4 rounded-xl mb-4 active:opacity-70"
          >
            <Text className="text-white font-bold text-center">Warning</Text>
          </Pressable>

          <Pressable 
            onPress={() => toastInfo("New Update", "A new version is available.")}
            className="bg-blue-500 p-4 rounded-xl mb-4 active:opacity-70"
          >
            <Text className="text-white font-bold text-center">Info</Text>
          </Pressable>
        </ScrollView>

        {/* Render the Toaster at the root level */}
        <Toaster />
      </BackgroundContainer>
    </>
  );
}