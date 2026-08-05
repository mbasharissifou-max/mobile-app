// A mock service for the post-signup onboarding flow.

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const onboardingService = {
  saveRole: async (role: string) => {
    await delay(1000);
    // In a real app, you'd send this to your backend via an authorized request
    return { success: true, role };
  },

  saveLocationInfo: async (locationData: {
    currentLocation: string;
    movingTo: string;
    movingDate: string;
  }) => {
    await delay(1000);
    return { success: true, ...locationData };
  },
};