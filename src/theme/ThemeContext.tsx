import React, { createContext, useContext, useState, useMemo, useCallback } from 'react';
import { useColorScheme } from 'react-native';
import { ThemeColors, defaultColors, darkColors } from './colors';

interface ThemeContextType {
  colors: ThemeColors;
  isDark: boolean;
  setScheme: (scheme: 'light' | 'dark') => void;
  updateColors: (overrides: Partial<ThemeColors>) => void;
  resetColors: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
  colors: defaultColors,
  isDark: false,
  setScheme: () => {},
  updateColors: () => {},
  resetColors: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme = useColorScheme();
  const [scheme, setScheme] = useState<'light' | 'dark'>('light');
  const [customOverrides, setCustomOverrides] = useState<Partial<ThemeColors>>({});

  const isDark = scheme === 'dark';

  const baseColors = isDark ? darkColors : defaultColors;

  const colors = useMemo<ThemeColors>(
    () => ({ ...baseColors, ...customOverrides }),
    [baseColors, customOverrides],
  );

  const updateColors = useCallback((overrides: Partial<ThemeColors>) => {
    setCustomOverrides((prev) => ({ ...prev, ...overrides }));
  }, []);

  const resetColors = useCallback(() => {
    setCustomOverrides({});
  }, []);

  const value = useMemo(
    () => ({ colors, isDark, setScheme, updateColors, resetColors }),
    [colors, isDark, updateColors, resetColors],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
