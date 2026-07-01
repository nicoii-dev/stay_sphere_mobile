import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Button, Chip, Divider } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

export default function BookingDetailScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[styles.imageSection, { backgroundColor: appColors.surfaceVariant }]}>
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: appColors.surface }]}
            onPress={() => navigation?.goBack()}
          >
            <Icon source="arrow-left" size={24} color={appColors.text} />
          </TouchableOpacity>
          <Chip
            style={[styles.statusBadge, { backgroundColor: appColors.success + '20' }]}
            textStyle={{ color: appColors.success }}
          >
            Confirmed
          </Chip>
        </View>

        <View style={styles.content}>
          <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
            Beachfront Paradise
          </Text>
          <View style={styles.locationRow}>
            <Icon source="map-marker" size={18} color={appColors.textSecondary} />
            <Text variant="bodyMedium" style={{ color: appColors.textSecondary, marginLeft: 4 }}>
              Malibu, California
            </Text>
          </View>

          <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Booking Details
          </Text>

          <View style={styles.detailRow}>
            <View style={styles.detailItem}>
              <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                Check-in
              </Text>
              <Text variant="bodyLarge" style={{ color: appColors.text, fontWeight: '600' }}>
                Jun 15, 2026
              </Text>
              <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                3:00 PM
              </Text>
            </View>
            <Icon source="arrow-right-bold" size={24} color={appColors.textSecondary} />
            <View style={styles.detailItem}>
              <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                Check-out
              </Text>
              <Text variant="bodyLarge" style={{ color: appColors.text, fontWeight: '600' }}>
                Jun 20, 2026
              </Text>
              <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                11:00 AM
              </Text>
            </View>
          </View>

          <View style={styles.infoGrid}>
            <View style={styles.infoItem}>
              <Icon source="account" size={20} color={appColors.textSecondary} />
              <Text variant="bodyMedium" style={{ color: appColors.text, marginLeft: 8 }}>
                4 Guests
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Icon source="bed" size={20} color={appColors.textSecondary} />
              <Text variant="bodyMedium" style={{ color: appColors.text, marginLeft: 8 }}>
                2 Bedrooms
              </Text>
            </View>
          </View>

          <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Price Breakdown
          </Text>

          {[
            { label: '$450 x 5 nights', value: '$2,250' },
            { label: 'Cleaning fee', value: '$120' },
            { label: 'Service fee', value: '$180' },
            { label: 'Taxes', value: '$225' },
          ].map((item) => (
            <View key={item.label} style={styles.priceRow}>
              <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
                {item.label}
              </Text>
              <Text variant="bodyMedium" style={{ color: appColors.text }}>
                {item.value}
              </Text>
            </View>
          ))}

          <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

          <View style={styles.totalRow}>
            <Text variant="titleMedium" style={{ color: appColors.text, fontWeight: '700' }}>
              Total
            </Text>
            <Text variant="titleMedium" style={{ color: appColors.primary, fontWeight: '700' }}>
              $2,775
            </Text>
          </View>

          <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Cancellation Policy
          </Text>
          <Text variant="bodyMedium" style={{ color: appColors.textSecondary, lineHeight: 22 }}>
            Free cancellation up to 48 hours before check-in. After that, a 50% refund up to 24 hours before.
          </Text>

          <View style={styles.actionButtons}>
            <Button
              mode="outlined"
              style={[styles.actionBtn, { borderColor: appColors.error }]}
              textColor={appColors.error}
              icon="cancel"
            >
              Cancel Booking
            </Button>
            <Button
              mode="contained"
              style={[styles.actionBtn, { backgroundColor: appColors.primary }]}
              labelStyle={{ color: appColors.textOnPrimary }}
              icon="message-text"
            >
              Contact Host
            </Button>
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
  imageSection: {
    height: 200,
    justifyContent: 'flex-end',
    padding: 20,
  },
  backButton: {
    position: 'absolute',
    top: 48,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  statusBadge: {
    alignSelf: 'flex-start',
  },
  content: {
    padding: 20,
  },
  title: {
    fontWeight: '700',
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  divider: {
    marginVertical: 20,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  detailItem: {
    alignItems: 'center',
    gap: 4,
  },
  infoGrid: {
    flexDirection: 'row',
    gap: 24,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButtons: {
    gap: 12,
    marginTop: 24,
  },
  actionBtn: {
    borderRadius: 12,
  },
});
