import { useState } from "react";
import { router } from "expo-router";
import { onboardingService } from "@//features/onboarding/services/onboardingService";
import { useToast } from "../../../shared/hooks/useToast";
import { Ionicons } from "@expo/vector-icons";

export interface Role {
  id: string;
  title: string;
  subtitle: string;
  iconName: keyof typeof Ionicons.glyphMap;
}

export const useRoleSelection = () => {
  const [selectedRole, setSelectedRole] = useState<string | null>(
    "military_family"
  );
  const [isLoading, setIsLoading] = useState(false);

  const toast = useToast();

  const roles: Role[] = [
    {
      id: "military_family",
      title: "Military Family",
      subtitle:
        "Active duty, veterans & military spouses seeking verified relocation support.",
      iconName: "shield",
    },
    {
      id: "landlord",
      title: "Landlord / Property Manager",
      subtitle:
        "List and manage properties for verified military tenants.",
      iconName: "business",
    },
    {
      id: "base_partner",
      title: "Base Partner",
      subtitle:
        "Provide housing, services, schools, and support to military families.",
      iconName: "briefcase",
    },
  ];

  const handleContinue = async () => {
    if (!selectedRole) {
      toast.error(
        "Selection Required",
        "Please select a role to continue."
      );
      return;
    }

    setIsLoading(true);

    try {
      await onboardingService.saveRole(selectedRole);
      router.push("/auth/location-info");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to save role.";

      toast.error("Error", message);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    selectedRole,
    setSelectedRole,
    roles,
    isLoading,
    handleContinue,
  };
};