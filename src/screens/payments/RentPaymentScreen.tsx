import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, Card, Divider } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const recentTransactions = [
  { label: 'Rent', amount: '$2,299.00' },
  { label: 'Storage Unit', amount: '$350.00' },
  { label: 'Waste', amount: '$25.00' },
  { label: 'Pest Control', amount: '$30.00' },
  { label: 'Water', amount: '$85.00' },
  { label: 'Electricity', amount: '$110.00' },
  { label: 'Gas', amount: '$95.00' },
  { label: 'Pet Fee', amount: '$150.00' },
];

export default function RentPaymentScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
          Rent Payment
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Card style={[styles.balanceCard, { backgroundColor: appColors.primary }]}>
          <Text variant="bodySmall" style={styles.balanceLabel}>
            Unpaid Rent Balance
          </Text>
          <Text variant="headlineLarge" style={styles.balanceAmount}>
            $2,299
          </Text>
          <Text variant="bodySmall" style={styles.dueDate}>
            Due Date: 18 Apr 2024
          </Text>
        </Card>

        <View style={styles.paymentButtons}>
          <Button
            mode="contained"
            style={[styles.payButton, { backgroundColor: appColors.primary }]}
            labelStyle={{ color: appColors.textOnPrimary, fontSize: 15 }}
            contentStyle={styles.buttonContent}
            onPress={() => {}}
          >
            Pay using Sparc
          </Button>
          <Button
            mode="outlined"
            style={[styles.payButton, { borderColor: appColors.primary }]}
            textColor={appColors.primary}
            contentStyle={styles.buttonContent}
            onPress={() => {}}
          >
            Pay using ELDEN PORTAL
          </Button>
        </View>

        <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
          Upcoming Payment
        </Text>
        <View style={[styles.upcomingCard, { backgroundColor: appColors.card }]}>
          <View style={styles.upcomingRow}>
            <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
              Due Date
            </Text>
            <Text variant="bodyMedium" style={{ color: appColors.text, fontWeight: '600' }}>
              18 May 2024
            </Text>
          </View>
          <View style={[styles.upcomingRow, { marginTop: 8 }]}>
            <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
              Amount
            </ Text>
            <Text variant="bodyMedium" style={{ color: appColors.text, fontWeight: '600' }}>
              $2,299.00
            </Text>
          </View>
        </View>

        <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
          Recent Transactions
        </Text>
        {recentTransactions.map((item, index) => (
          <View key={item.label}>
            <View style={styles.transactionRow}>
              <Text variant="bodyMedium" style={{ color: appColors.text }}>
                {item.label}
              </Text>
              <Text variant="bodyMedium" style={{ color: appColors.text, fontWeight: '600' }}>
                {item.amount}
              </Text>
            </View>
            {index < recentTransactions.length - 1 && (
              <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />
            )}
          </View>
        ))}

        <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
          Transaction History
        </Text>
        <View style={[styles.historyCard, { backgroundColor: appColors.card }]}>
          <View style={styles.historyRow}>
            <View style={styles.historyLeft}>
              <View style={[styles.historyDot, { backgroundColor: appColors.success }]} />
              <View>
                <Text variant="bodyMedium" style={{ color: appColors.text, fontWeight: '600' }}>
                  Rent Payment
                </Text>
                <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                  18 Mar 2024
                </Text>
              </View>
            </View>
            <Text variant="bodyMedium" style={{ color: appColors.success, fontWeight: '600' }}>
              -$2,299.00
            </Text>
          </View>
        </View>
      </ScrollView>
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
    paddingBottom: 100,
  },
  balanceCard: {
    borderRadius: 16,
    padding: 24,
    marginBottom: 20,
    alignItems: 'center',
  },
  balanceLabel: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  balanceAmount: {
    color: '#FFFFFF',
    fontWeight: '700',
    marginTop: 4,
  },
  dueDate: {
    color: 'rgba(255,255,255,0.8)',
    marginTop: 8,
  },
  paymentButtons: {
    gap: 12,
    marginBottom: 24,
  },
  payButton: {
    borderRadius: 12,
  },
  buttonContent: {
    height: 48,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 12,
  },
  upcomingCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  upcomingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  divider: {
    height: 1,
  },
  historyCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  historyLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  historyDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});
