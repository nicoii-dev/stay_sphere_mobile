import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Text, TextInput, Button, Divider } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const ADMIN_FEE_RATE = 0.05;

export default function ServiceCheckoutScreen({ route, navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { name, price, description } = route.params as {
    name: string;
    price: number;
    description: string;
  };

  const [roomNumber, setRoomNumber] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const adminFee = price * ADMIN_FEE_RATE;
  const totalPrice = price + adminFee;

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: appColors.background }]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        keyboardShouldPersistTaps="handled"
      >
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <TouchableOpacity onPress={() => navigation?.goBack()}>
            <Icon source="arrow-left" size={24} color={appColors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
            {name}
          </Text>
          <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
            StaySphere Services
          </Text>
        </View>

        <View style={styles.formSection}>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Service Details
          </Text>

          <TextInput
            label="Room Number"
            value={roomNumber}
            onChangeText={setRoomNumber}
            mode="outlined"
            style={[styles.input, { backgroundColor: appColors.surface }]}
            outlineColor={appColors.border}
            activeOutlineColor={appColors.primary}
            textColor={appColors.text}
            placeholderTextColor={appColors.textSecondary}
          />

          <TextInput
            label="Date"
            value={date}
            onChangeText={setDate}
            mode="outlined"
            style={[styles.input, { backgroundColor: appColors.surface }]}
            outlineColor={appColors.border}
            activeOutlineColor={appColors.primary}
            textColor={appColors.text}
            placeholderTextColor={appColors.textSecondary}
            placeholder="MM/DD/YYYY"
          />

          <TextInput
            label="Time"
            value={time}
            onChangeText={setTime}
            mode="outlined"
            style={[styles.input, { backgroundColor: appColors.surface }]}
            outlineColor={appColors.border}
            activeOutlineColor={appColors.primary}
            textColor={appColors.text}
            placeholderTextColor={appColors.textSecondary}
            placeholder="HH:MM AM/PM"
          />
        </View>

        <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

        <View style={styles.section}>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Price Details
          </Text>

          <View style={styles.priceRow}>
            <Text variant="bodyMedium" style={{ color: appColors.text }}>
              Price
            </Text>
            <Text variant="bodyMedium" style={{ color: appColors.text }}>
              ${price.toFixed(2)}
            </Text>
          </View>

          <View style={styles.priceRow}>
            <Text variant="bodyMedium" style={{ color: appColors.text }}>
              Admin Fee
            </Text>
            <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
              ${adminFee.toFixed(2)}
            </Text>
          </View>

          <Divider style={[styles.innerDivider, { backgroundColor: appColors.border }]} />

          <View style={styles.priceRow}>
            <Text variant="titleMedium" style={[styles.totalLabel, { color: appColors.text }]}>
              Total Price
            </Text>
            <Text variant="titleMedium" style={[styles.totalValue, { color: appColors.primary }]}>
              ${totalPrice.toFixed(2)}
            </Text>
          </View>
        </View>

        <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

        <View style={styles.section}>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Payment Details
          </Text>
          <View style={[styles.paymentCard, { backgroundColor: appColors.surface, borderColor: appColors.border }]}>
            <View style={styles.paymentRow}>
              <Icon source="credit-card" size={24} color={appColors.primary} />
              <Text variant="bodyMedium" style={{ color: appColors.text, marginLeft: 12, flex: 1 }}>
                Visa ending in 4242
              </Text>
              <Icon source="check-circle" size={20} color={appColors.success} />
            </View>
            <Text variant="bodySmall" style={{ color: appColors.textSecondary, marginTop: 4, marginLeft: 36 }}>
              Expires 12/26
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: appColors.surface, borderTopColor: appColors.border }]}>
        <Button
          mode="contained"
          buttonColor={appColors.primary}
          textColor={appColors.textOnPrimary}
          style={styles.confirmButton}
          contentStyle={styles.buttonContent}
          labelStyle={styles.buttonLabel}
          onPress={() =>
            navigation?.navigate('ServiceSuccess')
          }
        >
          Confirm
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 8,
  },
  formSection: {
    paddingHorizontal: 20,
    marginTop: 16,
  },
  title: {
    fontWeight: '700',
    marginBottom: 4,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 16,
  },
  input: {
    marginBottom: 12,
    borderRadius: 8,
  },
  divider: {
    marginVertical: 20,
    marginHorizontal: 20,
  },
  innerDivider: {
    marginVertical: 8,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  totalLabel: {
    fontWeight: '600',
  },
  totalValue: {
    fontWeight: '700',
  },
  paymentCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
  },
  confirmButton: {
    borderRadius: 12,
  },
  buttonContent: {
    height: 48,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
});
