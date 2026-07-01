import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, RadioButton } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const paymentOptions = [
  { value: 'cash', label: 'Cash' },
  { value: 'mastercard', label: 'Mastercard', detail: '8354' },
  { value: 'card', label: 'Debit or Credit Card' },
];

export default function PaymentMethodScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState('cash');

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
          Payment Method
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <RadioButton.Group value={selected} onValueChange={setSelected}>
          {paymentOptions.map((option) => (
            <View
              key={option.value}
              style={[
                styles.optionRow,
                {
                  backgroundColor: appColors.card,
                  borderColor:
                    selected === option.value ? appColors.primary : appColors.border,
                },
              ]}
            >
              <RadioButton value={option.value} color={appColors.primary} />
              <View style={styles.optionInfo}>
                <Text variant="bodyMedium" style={{ color: appColors.text, fontWeight: '600' }}>
                  {option.label}
                </Text>
                {option.detail && (
                  <Text variant="bodySmall" style={{ color: appColors.textSecondary, marginTop: 2 }}>
                    **** {option.detail}
                  </Text>
                )}
              </View>
              <Icon source="credit-card" size={24} color={appColors.textSecondary} />
            </View>
          ))}
        </RadioButton.Group>

        <View style={styles.cardHint}>
          <Icon source="shield-check" size={20} color={appColors.success} />
          <Text
            variant="bodySmall"
            style={{ color: appColors.textSecondary, marginLeft: 8, flex: 1 }}
          >
            Your card details will be saved securely.
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: appColors.surface, borderTopColor: appColors.border }]}>
        <Button
          mode="contained"
          style={[styles.continueButton, { backgroundColor: appColors.primary }]}
          labelStyle={{ color: appColors.textOnPrimary, fontSize: 16 }}
          contentStyle={styles.buttonContent}
          onPress={() => {}}
        >
          Continue
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  title: {
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    marginBottom: 12,
  },
  optionInfo: {
    flex: 1,
    marginLeft: 8,
  },
  cardHint: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  continueButton: {
    borderRadius: 12,
  },
  buttonContent: {
    height: 48,
  },
});
