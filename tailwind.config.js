// root tailwind.config.js
const { colors } = require('./src/shared/theme/colors');

module.exports = {
  // This preset is required by NativeWind!
  presets: [require("nativewind/preset")],
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: colors.primary,
        "primary-light": colors.primaryLight,
        accent: colors.accent,
        background: colors.background,
        card: colors.card,
        "text-primary": colors.textPrimary,
        "text-secondary": colors.textSecondary,
        "text-muted": colors.textMuted,
        error: colors.error,
        success: colors.success,
        warning: colors.warning,
        border: colors.border,
      },
    },
  },
  plugins: [],
};                                                                                                                                                                                                