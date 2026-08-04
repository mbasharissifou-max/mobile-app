// A mock service simulating network requests. 
// Replace these with actual fetch/axios calls when your backend is ready.

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const authService = {
  login: async (email: string, password: string) => {
    await delay(1500);
    if (email === "test@houseops.com" && password === "password123") {
      return { success: true, token: "mock-auth-token" };
    }
    throw new Error("Invalid email or password.");
  },

  signUp: async (userData: { email: string; password: string; fullName: string }) => {
    await delay(2000);
    // Simulate checking if user already exists
    if (userData.email === "exists@houseops.com") {
      throw new Error("An account with this email already exists.");
    }
    return { success: true, userId: "mock-user-id" };
  },

  requestPasswordReset: async (email: string) => {
    await delay(1500);
    return { success: true, message: `OTP sent to ${email}` };
  },

  verifyOtp: async (otp: string) => {
    await delay(1500);
    if (otp !== "123456") {
      throw new Error("Invalid verification code. Please try again.");
    }
    return { success: true };
  },

  resetPassword: async (newPassword: string) => {
    await delay(1500);
    return { success: true };
  },
};