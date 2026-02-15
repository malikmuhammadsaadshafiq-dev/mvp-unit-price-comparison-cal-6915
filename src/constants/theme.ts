export const COLORS = {
  background: ['#dbeafe', '#eef2ff', '#f3e8ff'] as const,
  accent: '#818cf8',
  text: '#1f2937',
  textLight: '#6b7280',
  white: '#ffffff',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  border: '#e5e7eb',
  inputBg: '#f9fafb',
};

export const SHADOWS = {
  clay: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  },
  button: {
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  fab: {
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const FONTS = {
  regular: 'Outfit_400Regular',
  semiBold: 'Outfit_600SemiBold',
  bold: 'Outfit_700Bold',
};