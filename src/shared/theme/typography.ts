// src/shared/theme/typography.ts
export const typography = {
  fontFamily: { regular: 'System', medium: 'System', semiBold: 'System', bold: 'System' },
  fontSize: { xs: 11, sm: 13, base: 15, md: 17, lg: 19, xl: 22, '2xl': 26, '3xl': 30, '4xl': 36 },
  lineHeight: { tight: 1.2, normal: 1.5, relaxed: 1.75 },
  fontWeight: { normal: '400' as const, medium: '500' as const, semiBold: '600' as const, bold: '700' as const, extraBold: '800' as const },
} as const;