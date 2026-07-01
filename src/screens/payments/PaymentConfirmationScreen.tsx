import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

export default function PaymentConfirmationScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <View style={[styles.content, { paddingTop: insets.top }]}>
        <View style={[styles.iconContainer, { backgroundColor: appColors.success + '20' }]}>
          <Icon source="check" size={48} color={appColors.success} />
        </View>
        <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
          Payment Successful
        </Text>
        <Text variant="bodyLarge" style={[styles.subtitle, { color: appColors.textSecondary }]}>
          Payment Confirmation
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
  },
});
