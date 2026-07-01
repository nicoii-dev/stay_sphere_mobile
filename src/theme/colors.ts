export interface ThemeColors {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  secondary: string;
  secondaryLight: string;
  secondaryDark: string;
  accent: string;
  background: string;
  surface: string;
  surfaceVariant: string;
  text: string;
  textSecondary: string;
  textOnPrimary: string;
  textOnSecondary: string;
  border: string;
  borderLight: string;
  error: string;
  success: string;
  warning: string;
  info: string;
  disabled: string;
  disabledText: string;
  card: string;
  shadow: string;
  overlay: string;
  tabBar: string;
  tabBarInactive: string;
  statusBar: 'light-content' | 'dark-content';
}

export const defaultColors: ThemeColors = {
  primary: '#4F46E5',
  primaryLight: '#818CF8',
  primaryDark: '#3730A3',
  secondary: '#0EA5E9',
  secondaryLight: '#38BDF8',
  secondaryDark: '#0284C7',
  accent: '#F59E0B',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceVariant: '#F1F5F9',
  text: '#0F172A',
  textSecondary: '#64748B',
  textOnPrimary: '#FFFFFF',
  textOnSecondary: '#FFFFFF',
  border: '#E2E8F0',
  borderLight: '#F1F5F9',
  error: '#EF4444',
  success: '#10B981',
  warning: '#F59E0B',
  info: '#3B82F6',
  disabled: '#E2E8F0',
  disabledText: '#94A3B8',
  card: '#FFFFFF',
  shadow: '#000000',
  overlay: 'rgba(0, 0, 0, 0.5)',
  tabBar: '#FFFFFF',
  tabBarInactive: '#94A3B8',
  statusBar: 'dark-content',
};

export const darkColors: ThemeColors = {
  primary: '#818CF8',
  primaryLight: '#A5B4FC',
  primaryDark: '#4F46E5',
  secondary: '#38BDF8',
  secondaryLight: '#7DD3FC',
  secondaryDark: '#0EA5E9',
  accent: '#FBBF24',
  background: '#0F172A',
  surface: '#1E293B',
  surfaceVariant: '#334155',
  text: '#F8FAFC',
  textSecondary: '#94A3B8',
  textOnPrimary: '#FFFFFF',
  textOnSecondary: '#FFFFFF',
  border: '#334155',
  borderLight: '#1E293B',
  error: '#F87171',
  success: '#34D399',
  warning: '#FBBF24',
  info: '#60A5FA',
  disabled: '#475569',
  disabledText: '#64748B',
  card: '#1E293B',
  shadow: '#000000',
  overlay: 'rgba(0, 0, 0, 0.7)',
  tabBar: '#1E293B',
  tabBarInactive: '#64748B',
  statusBar: 'light-content',
};
