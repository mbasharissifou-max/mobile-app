// App.tsx
import { View, Text, Pressable, ScrollView } from "react-native";
import { Toaster } from "./components/ui/Toaster";
// Import the new flat functions
import { toastSuccess, toastError, toastInfo, toastWarning } from "./utils/toast";

export default function App() {
  return (
    <>
      <ScrollView className="flex-1 bg-white p-6">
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
    </>
  );
}