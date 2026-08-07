const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const onboardingService = {
  saveRole: async (role: string): Promise<{ success: boolean }> => {
    await delay(800);
    return { success: true };
  },
  saveLocation: async (data: { currentCity: string; destinationCity: string; movingDate: string }): Promise<{ success: boolean }> => {
    await delay(800);
    return { success: true };
  },
};