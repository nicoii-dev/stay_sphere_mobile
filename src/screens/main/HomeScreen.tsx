import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Text, Searchbar, Chip, Card, Avatar, Button } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const { width } = Dimensions.get('window');

const quickActions = [
  { id: '1', label: 'Services', icon: 'room-service', route: 'Services' },
  { id: '2', label: 'Maintenance', icon: 'wrench', route: 'Maintenance' },
  { id: '3', label: 'Amenities', icon: 'sofa', route: 'Amenities' },
  { id: '4', label: 'Events', icon: 'calendar-star', route: 'Events' },
  { id: '5', label: 'My Bookings', icon: 'calendar-check', route: 'MyBookings' },
  { id: '6', label: 'Rent Payment', icon: 'cash', route: 'RentPayment' },
  { id: '7', label: 'Contact Us', icon: 'phone', route: 'ContactUs' },
  { id: '8', label: 'Offers', icon: 'tag', route: 'CommunityOffers' },
];

const categories = [
  { id: '1', name: 'All', icon: 'home' },
  { id: '2', name: 'Villas', icon: 'tree' },
  { id: '3', name: 'Apartments', icon: 'city' },
  { id: '4', name: 'Cabins', icon: 'pine-tree' },
  { id: '5', name: 'Beach', icon: 'beach' },
];

const featuredProperties = [
  {
    id: '1',
    title: 'Luxury Beach Villa',
    location: 'Malibu, California',
    price: 450,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400',
  },
  {
    id: '2',
    title: 'Modern Downtown Loft',
    location: 'New York City',
    price: 280,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400',
  },
  {
    id: '3',
    title: 'Cozy Mountain Cabin',
    location: 'Aspen, Colorado',
    price: 350,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400',
  },
];

export default function HomeScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = React.useState('');

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <View style={styles.headerRow}>
            <View>
              <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
                Welcome back,
              </Text>
              <Text variant="headlineSmall" style={[styles.greeting, { color: appColors.text }]}>
                Alex Johnson
              </Text>
            </View>
            <TouchableOpacity onPress={() => navigation?.navigate('Notifications')}>
              <View style={[styles.notificationBadge, { backgroundColor: appColors.surface }]}>
                <Icon source="bell" size={24} color={appColors.text} />
                <View style={[styles.badge, { backgroundColor: appColors.error }]}>
                  <Text style={styles.badgeText}>3</Text>
                </View>
              </View>
            </TouchableOpacity>
          </View>

          <Searchbar
            placeholder="Search properties..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={[styles.searchBar, { backgroundColor: appColors.surface }]}
            inputStyle={{ color: appColors.text }}
            iconColor={appColors.textSecondary}
            placeholderTextColor={appColors.textSecondary}
          />
        </View>

        <View style={styles.section}>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Quick Actions
          </Text>
          <View style={styles.quickActionGrid}>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.id}
                style={[styles.quickActionItem, { backgroundColor: appColors.card }]}
                onPress={() => navigation?.navigate(action.route)}
              >
                <View style={[styles.quickActionIcon, { backgroundColor: appColors.primaryLight + '20' }]}>
                  <Icon source={action.icon as any} size={24} color={appColors.primary} />
                </View>
                <Text variant="labelSmall" style={{ color: appColors.text, textAlign: 'center' }} numberOfLines={2}>
                  {action.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Categories
          </Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
            {categories.map((cat) => (
              <Chip
                key={cat.id}
                icon={cat.icon}
                mode="outlined"
                style={[styles.chip, { borderColor: appColors.border }]}
                textStyle={{ color: appColors.text }}
                onPress={() => {}}
              >
                {cat.name}
              </Chip>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
              Featured
            </Text>
            <TouchableOpacity onPress={() => navigation?.navigate('Properties')}>
              <Text variant="bodyMedium" style={{ color: appColors.primary }}>
                See All
              </Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {featuredProperties.map((property) => (
              <TouchableOpacity
                key={property.id}
                onPress={() => navigation?.navigate('PropertyDetail', { id: property.id })}
              >
                <Card style={[styles.featuredCard, { backgroundColor: appColors.card }]}>
                  <Card.Cover
                    source={{ uri: property.image }}
                    style={styles.cardImage}
                  />
                  <Card.Content style={styles.cardContent}>
                    <Text
                      variant="titleSmall"
                      style={[styles.cardTitle, { color: appColors.text }]}
                      numberOfLines={1}
                    >
                      {property.title}
                    </Text>
                    <Text
                      variant="bodySmall"
                      style={{ color: appColors.textSecondary }}
                      numberOfLines={1}
                    >
                      {property.location}
                    </Text>
                    <View style={styles.cardFooter}>
                      <Text variant="titleMedium" style={{ color: appColors.primary }}>
                        ${property.price}
                        <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                          /night
                        </Text>
                      </Text>
                      <View style={styles.rating}>
                        <Icon source="star" size={16} color={appColors.accent} />
                        <Text variant="bodySmall" style={{ color: appColors.text }}>
                          {property.rating}
                        </Text>
                      </View>
                    </View>
                  </Card.Content>
                </Card>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Recent Bookings
          </Text>
          {[1, 2].map((item) => (
            <Card
              key={item}
              style={[styles.bookingCard, { backgroundColor: appColors.card }]}
              onPress={() => navigation?.navigate('BookingDetail', { id: String(item) })}
            >
              <View style={styles.bookingRow}>
                <Avatar.Icon
                  size={48}
                  icon="calendar-check"
                  style={{ backgroundColor: appColors.primaryLight }}
                  color={appColors.primary}
                />
                <View style={styles.bookingInfo}>
                  <Text variant="titleSmall" style={{ color: appColors.text }}>
                    Beachfront Paradise
                  </Text>
                  <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                    {item === 1 ? 'Jun 15 - Jun 20' : 'Jul 1 - Jul 5'}
                  </Text>
                  <Chip
                    mode="flat"
                    style={[
                      styles.statusChip,
                      {
                        backgroundColor:
                          item === 1 ? appColors.success + '20' : appColors.warning + '20',
                      },
                    ]}
                    textStyle={{
                      color: item === 1 ? appColors.success : appColors.warning,
                      fontSize: 11,
                    }}
                  >
                    {item === 1 ? 'Confirmed' : 'Pending'}
                  </Chip>
                </View>
                <Text variant="titleMedium" style={{ color: appColors.text }}>
                  ${item === 1 ? '2,250' : '1,400'}
                </Text>
              </View>
            </Card>
          ))}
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
    paddingBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  greeting: {
    fontWeight: '700',
  },
  notificationBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
  },
  searchBar: {
    borderRadius: 12,
    elevation: 0,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 12,
  },
  quickActionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickActionItem: {
    width: (width - 64) / 4,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 12,
    elevation: 1,
  },
  quickActionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categories: {
    flexDirection: 'row',
  },
  chip: {
    marginRight: 8,
  },
  featuredCard: {
    width: width * 0.7,
    marginRight: 16,
    borderRadius: 16,
    elevation: 2,
  },
  cardImage: {
    height: 140,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  cardContent: {
    paddingVertical: 12,
  },
  cardTitle: {
    fontWeight: '600',
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  bookingCard: {
    marginBottom: 12,
    borderRadius: 12,
    padding: 16,
  },
  bookingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bookingInfo: {
    flex: 1,
    gap: 2,
  },
  statusChip: {
    height: 24,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
});
