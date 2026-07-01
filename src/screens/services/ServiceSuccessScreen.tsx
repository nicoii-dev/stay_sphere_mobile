import React from 'react';
import {
  View,
  StyleSheet,
} from 'react-native';
import { Text, Button } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

export default function ServiceSuccessScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <View style={[styles.content, { paddingTop: insets.top + 80 }]}>
        <View style={[styles.iconCircle, { backgroundColor: appColors.success + '20' }]}>
          <Icon source="check-circle" size={64} color={appColors.success} />
        </View>

        <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
          Your Service Request is on its way
        </Text>

        <Text variant="bodyMedium" style={[styles.subtitle, { color: appColors.textSecondary }]}>
          We will notify you once it's complete.
        </Text>

        <Button
          mode="contained"
          buttonColor={appColors.primary}
          textColor={appColors.textOnPrimary}
          style={styles.button}
          contentStyle={styles.buttonContent}
          labelStyle={styles.buttonLabel}
          onPress={() => navigation?.navigate('Services')}
        >
          Request More
        </Button>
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
    paddingHorizontal: 40,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 48,
  },
  button: {
    borderRadius: 12,
    width: '100%',
  },
  buttonContent: {
    height: 48,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
});
