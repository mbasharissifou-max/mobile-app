import type { FC } from "react";
import type { SvgProps } from "react-native-svg";

import HouseTrusted from "@assets/illustrations/illustration_trusted.svg";
import Landlord from "@assets/illustrations/illustration_landlord.svg";
import AllInOne from "@assets/illustrations/illustration_all_in_one.svg";

export interface OnboardingSlide {
  id: string;
  title: string;
  subtitle?: string;
  description: string;
  // Use SvgProps from react-native-svg instead of React.SVGProps
  Illustration: FC<SvgProps>;
}

export const ONBOARDING_DATA: OnboardingSlide[] = [
      {
    id: "1",
    title: "Move With Confidence",
    subtitle: "Safe & Trusted Housing",
    description: "Find Trusted Homes Near Your Next Assignment Without Worrying Abut Scans Of Unsafe Listings.",
    Illustration: Landlord,
  },
  {
    id: "2",
    title: "Verified Housing",
    subtitle: "Background Checked Landlords",
    description: "Browse Verified Landlords And Trusted Homes Designed Specifically For Military Families Nationwide.",
    Illustration: HouseTrusted,
  },

  {
    id: "3",
    title: "Everything You Need",
    subtitle: "All-In-One Platform",
    description: "Housing, Utilities, Daycare, Hospital, Schools, Spouse Jobs, Storage, Emergency Support And Relocation Resources - All In One App.",
    Illustration: AllInOne,
  },
];