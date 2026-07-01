import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, Card, Divider } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const priceItems = [
  { label: 'Rent', amount: '$2,299.00' },
  { label: 'Storage Unit', amount: '$350.00' },
  { label: 'Waste', amount: '$25.00' },
  { label: 'Pest Control', amount: '$30.00' },
  { label: 'Water', amount: '$85.00' },
  { label: 'Electricity', amount: '$110.00' },
  { label: 'Gas', amount: '$95.00' },
  { label: 'Pet Fee', amount: '$150.00' },
];

const total = priceItems.reduce(
  (sum, item) => sum + parseFloat(item.amount.replace(/[$,]/g, '')),
  0,
);

export default function PaymentCheckoutScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
            Checkout
          </Text>
        </View>

        <Card style={[styles.apartmentCard, { backgroundColor: appColors.card }]}>
          <Icon source="home" size={24} color={appColors.primary} />
          <View style={styles.apartmentInfo}>
            <Text variant="titleSmall" style={{ color: appColors.text, fontWeight: '600' }}>
              Apartment No. 164 - Elden Galleria
            </Text>
            <Text variant="bodySmall" style={{ color: appColors.textSecondary, marginTop: 2 }}>
              Rent Payment
            </Text>
          </View>
        </Card>

        <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
          Price Breakdown
        </Text>

        <View style={[styles.breakdownCard, { backgroundColor: appColors.card }]}>
          {priceItems.map((item, index) => (
            <View key={item.label}>
              <View style={styles.breakdownRow}>
                <Text variant="bodyMedium" style={{ color: appColors.text }}>
                  {item.label}
                </Text>
                <Text variant="bodyMedium" style={{ color: appColors.text, fontWeight: '600' }}>
                  {item.amount}
                </Text>
              </View>
              {index < priceItems.length - 1 && (
                <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />
              )}
            </View>
          ))}
          <Divider style={[styles.totalDivider, { backgroundColor: appColors.primary }]} />
          <View style={styles.totalRow}>
            <Text variant="titleMedium" style={{ color: appColors.text, fontWeight: '700' }}>
              Total Price
            </Text>
            <Text variant="titleMedium" style={{ color: appColors.primary, fontWeight: '700' }}>
              ${total.toFixed(2)}
            </Text>
          </View>
        </View>

        <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
          Payment Details
        </Text>

        <View style={[styles.paymentCard, { backgroundColor: appColors.card }]}>
          <View style={styles.paymentRow}>
            <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
              Method
            </Text>
            <View style={styles.paymentMethod}>
              <Icon source="credit-card" size={18} color={appColors.text} />
              <Text variant="bodyMedium" style={{ color: appColors.text, marginLeft: 8 }}>
                Mastercard **** 8354
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: appColors.surface, borderTopColor: appColors.border }]}>
        <Button
          mode="contained"
          style={[styles.confirmButton, { backgroundColor: appColors.primary }]}
          labelStyle={{ color: appColors.textOnPrimary, fontSize: 16 }}
          contentStyle={styles.buttonContent}
          onPress={() => {}}
        >
          Confirm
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
    paddingBottom: 100,
  },
  apartmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
  },
  apartmentInfo: {
    flex: 1,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 12,
    marginHorizontal: 20,
  },
  breakdownCard: {
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  divider: {
    height: 1,
  },
  totalDivider: {
    height: 1,
    marginVertical: 8,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
  },
  paymentCard: {
    marginHorizontal: 20,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  paymentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  confirmButton: {
    borderRadius: 12,
  },
  buttonContent: {
    height: 48,
  },
});
