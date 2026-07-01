import React from 'react';
import { View, StyleSheet, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { Text, Button, Chip, Divider, Avatar } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const { width } = Dimensions.get('window');

const amenities = [
  'WiFi', 'Pool', 'AC', 'Kitchen', 'Parking', 'Gym',
];

export default function PropertyDetailScreen({ navigation, route }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <View
            style={[styles.mainImage, { backgroundColor: appColors.surfaceVariant }]}
          />
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: appColors.surface }]}
            onPress={() => navigation?.goBack()}
          >
            <Icon source="arrow-left" size={24} color={appColors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.titleRow}>
            <View style={{ flex: 1 }}>
              <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
                Luxury Beach Villa
              </Text>
              <View style={styles.locationRow}>
                <Icon source="map-marker" size={18} color={appColors.textSecondary} />
                <Text variant="bodyMedium" style={{ color: appColors.textSecondary, marginLeft: 4 }}>
                  Malibu, California
                </Text>
              </View>
            </View>
            <View style={[styles.ratingBadge, { backgroundColor: appColors.primaryLight + '20' }]}>
              <Icon source="star" size={16} color={appColors.accent} />
              <Text variant="titleSmall" style={{ color: appColors.text, marginLeft: 4 }}>
                4.9
              </Text>
            </View>
          </View>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text variant="titleLarge" style={{ color: appColors.primary, fontWeight: '700' }}>
                $450
              </Text>
              <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                per night
              </Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text variant="titleLarge" style={{ color: appColors.text, fontWeight: '600' }}>
                4
              </Text>
              <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                Bedrooms
              </Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text variant="titleLarge" style={{ color: appColors.text, fontWeight: '600' }}>
                3
              </Text>
              <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                Bathrooms
              </Text>
            </View>
          </View>

          <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            About this place
          </Text>
          <Text variant="bodyMedium" style={{ color: appColors.textSecondary, lineHeight: 22 }}>
            Experience luxury living at this stunning beachfront villa. With panoramic ocean views,
            private pool, and modern amenities, this is the perfect getaway for families and groups.
          </Text>

          <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Amenities
          </Text>
          <View style={styles.amenitiesGrid}>
            {amenities.map((amenity) => (
              <View key={amenity} style={styles.amenityItem}>
                <Icon source="check-circle" size={18} color={appColors.success} />
                <Text variant="bodyMedium" style={{ color: appColors.text, marginLeft: 8 }}>
                  {amenity}
                </Text>
              </View>
            ))}
          </View>

          <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Host
          </Text>
          <View style={styles.hostRow}>
            <Avatar.Text
              size={48}
              label="SJ"
              style={{ backgroundColor: appColors.primary }}
              color={appColors.textOnPrimary}
            />
            <View style={styles.hostInfo}>
              <Text variant="titleSmall" style={{ color: appColors.text }}>
                Sarah Johnson
              </Text>
              <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                Superhost · 2 years hosting
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: appColors.surface, borderTopColor: appColors.border }]}>
        <View>
          <Text variant="titleMedium" style={{ color: appColors.primary, fontWeight: '700' }}>
            $450
          </Text>
          <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
            total before taxes
          </Text>
        </View>
        <Button
          mode="contained"
          style={[styles.bookButton, { backgroundColor: appColors.primary }]}
          labelStyle={{ color: appColors.textOnPrimary, fontSize: 16 }}
          onPress={() => {}}
        >
          Book Now
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContainer: {
    position: 'relative',
  },
  mainImage: {
    width,
    height: 300,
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
  content: {
    padding: 20,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontWeight: '700',
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    paddingVertical: 16,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: '#E2E8F0',
  },
  divider: {
    marginVertical: 20,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 12,
  },
  amenitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  amenityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '45%',
  },
  hostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  hostInfo: {
    flex: 1,
  },
  bottomBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  bookButton: {
    borderRadius: 12,
  },
});
