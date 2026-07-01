import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Text, Card } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const amenities = [
  { id: '1', name: 'Annex', icon: 'sofa', route: 'AmenityDetail' },
  { id: '2', name: 'Flex Room', icon: 'grid', route: 'AmenityDetail' },
  { id: '3', name: 'Community Lounge', icon: 'seat-outline', route: 'AmenityDetail' },
  { id: '4', name: 'Pool & Pool Terrace', icon: 'pool', route: 'AmenityDetail' },
  { id: '5', name: 'Fitness Room & Yoga Lawn', icon: 'dumbbell', route: 'AmenityDetail' },
  { id: '6', name: 'Wellness Room', icon: 'spa', route: 'AmenityDetail' },
];

export default function AmenitiesScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <Text variant="headlineMedium" style={[styles.title, { color: appColors.text }]}>
            Amenities
          </Text>
        </View>

        <View style={styles.grid}>
          {amenities.map((amenity) => (
            <TouchableOpacity
              key={amenity.id}
              style={styles.gridItem}
              onPress={() => navigation?.navigate(amenity.route, { name: amenity.name, icon: amenity.icon })}
            >
              <Card style={[styles.amenityCard, { backgroundColor: appColors.card }]}>
                <View style={[styles.iconContainer, { backgroundColor: appColors.primaryLight + '20' }]}>
                  <Icon source={amenity.icon as any} size={36} color={appColors.primary} />
                </View>
                <Text
                  variant="titleSmall"
                  style={[styles.amenityName, { color: appColors.text }]}
                  numberOfLines={2}
                >
                  {amenity.name}
                </Text>
              </Card>
            </TouchableOpacity>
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
    paddingBottom: 24,
  },
  title: {
    fontWeight: '700',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
  },
  gridItem: {
    width: '50%',
    paddingHorizontal: 8,
    marginBottom: 16,
  },
  amenityCard: {
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    elevation: 2,
  },
  iconContainer: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  amenityName: {
    fontWeight: '600',
    textAlign: 'center',
  },
});
