import { useState } from "react";
import { router } from "expo-router";
import { authService } from "../services/authService";
import {useToast } from "@//shared/hooks/useToast";

export const useLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const toast = useToast();

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("Missing Fields", "Please enter email and password.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await authService.login(email, password);

      if (response.success && response.user) {
        // Optional: Save token to SecureStore here
        // await SecureStore.setItemAsync("token", response.token);

        const role = response.user.role;

        // ==========================================
        // THE GATEKEEPER: Role-Based Routing
        // ==========================================
        switch (role) {
          case "military_family":
            router.replace("/military");
            break;
            
          case "landlord":
            // router.replace("/(landlord)");
            toast.info("Coming Soon", "Landlord dashboard is under development.");
            break;
            
          case "base_partner":
            // router.replace("/(partner)");
            toast.info("Coming Soon", "Base Partner dashboard is under development.");
            break;
            
          default:
            toast.error("Error", "Unknown user role. Please contact support.");
        }
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Login failed.";
      toast.error("Login Failed", message);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    isLoading,
    handleLogin,
  };
};