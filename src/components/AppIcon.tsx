import React from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { useTheme as useAppTheme } from '../theme';

interface AppIconProps {
  source: string;
  size?: number;
  color?: string;
}

export default function AppIcon({ source, size = 24, color }: AppIconProps) {
  const { colors: appColors } = useAppTheme();

  return (
    <MaterialCommunityIcons
      name={source}
      size={size}
      color={color ?? appColors.text}
    />
  );
}
