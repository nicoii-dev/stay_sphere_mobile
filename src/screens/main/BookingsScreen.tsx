import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Chip, Card, Button, Avatar } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const tabs = ['Upcoming', 'Active', 'Completed', 'Cancelled'];

const bookings = [
  {
    id: '1',
    property: 'Beachfront Paradise',
    location: 'Malibu, CA',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400',
    checkIn: 'Jun 15, 2026',
    checkOut: 'Jun 20, 2026',
    status: 'confirmed',
    price: 2250,
  },
  {
    id: '2',
    property: 'Downtown Luxury Loft',
    location: 'New York, NY',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400',
    checkIn: 'Jul 1, 2026',
    checkOut: 'Jul 5, 2026',
    status: 'pending',
    price: 1400,
  },
  {
    id: '3',
    property: 'Mountain View Cabin',
    location: 'Aspen, CO',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400',
    checkIn: 'May 1, 2026',
    checkOut: 'May 5, 2026',
    status: 'completed',
    price: 1120,
  },
];

const statusColors: Record<string, string> = {
  confirmed: '#10B981',
  pending: '#F59E0B',
  completed: '#3B82F6',
  cancelled: '#EF4444',
};

export default function BookingsScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('Upcoming');

  const filtered =
    activeTab === 'All'
      ? bookings
      : bookings.filter(
          (b) => b.status === activeTab.toLowerCase().slice(0, -1),
        );

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
          My Bookings
        </Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsRow}
        contentContainerStyle={{ paddingHorizontal: 20 }}
      >
        {tabs.map((tab) => (
          <Chip
            key={tab}
            selected={activeTab === tab}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.tabChip,
              {
                backgroundColor:
                  activeTab === tab ? appColors.primary : appColors.surface,
              },
            ]}
            textStyle={{
              color: activeTab === tab ? appColors.textOnPrimary : appColors.text,
            }}
          >
            {tab}
          </Chip>
        ))}
      </ScrollView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {filtered.map((booking) => (
          <Card
            key={booking.id}
            style={[styles.bookingCard, { backgroundColor: appColors.card }]}
            onPress={() => navigation?.navigate('BookingDetail', { id: booking.id })}
          >
            <View style={styles.cardRow}>
              <View
                style={[styles.cardImage, { backgroundColor: appColors.surfaceVariant }]}
              />
              <View style={styles.cardInfo}>
                <Text variant="titleSmall" style={{ color: appColors.text }}>
                  {booking.property}
                </Text>
                <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                  {booking.location}
                </Text>
                <View style={styles.dateRow}>
                  <Icon source="calendar" size={14} color={appColors.textSecondary} />
                  <Text
                    variant="bodySmall"
                    style={{ color: appColors.textSecondary, marginLeft: 4 }}
                  >
                    {booking.checkIn} - {booking.checkOut}
                  </Text>
                </View>
                <View style={styles.statusRow}>
                  <View
                    style={[
                      styles.statusDot,
                      { backgroundColor: statusColors[booking.status] },
                    ]}
                  />
                  <Text
                    variant="bodySmall"
                    style={{
                      color: statusColors[booking.status],
                      textTransform: 'capitalize',
                    }}
                  >
                    {booking.status}
                  </Text>
                </View>
              </View>
              <Text
                variant="titleMedium"
                style={{ color: appColors.text, fontWeight: '700' }}
              >
                ${booking.price}
              </Text>
            </View>
          </Card>
        ))}

        {filtered.length === 0 && (
          <View style={styles.empty}>
            <Icon source="calendar-remove" size={48} color={appColors.disabledText} />
            <Text
              variant="bodyLarge"
              style={{ color: appColors.disabledText, marginTop: 12 }}
            >
              No {activeTab.toLowerCase()} bookings
            </Text>
          </View>
        )}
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
  tabsRow: {
    marginBottom: 8,
  },
  tabChip: {
    marginRight: 8,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  bookingCard: {
    marginBottom: 12,
    borderRadius: 12,
    padding: 12,
  },
  cardRow: {
    flexDirection: 'row',
    gap: 12,
  },
  cardImage: {
    width: 72,
    height: 72,
    borderRadius: 8,
  },
  cardInfo: {
    flex: 1,
    gap: 2,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  empty: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
});
