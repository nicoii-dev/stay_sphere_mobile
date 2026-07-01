import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Text, Card, Chip, Searchbar } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const { width } = Dimensions.get('window');
const cardWidth = (width - 52) / 2;

const filters = ['All', 'Price', 'Rating', 'Location', 'Amenities'];

const properties = [
  {
    id: '1',
    title: 'Luxury Beach Villa',
    location: 'Malibu, CA',
    price: 450,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400',
  },
  {
    id: '2',
    title: 'Modern Downtown Loft',
    location: 'New York, NY',
    price: 280,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400',
  },
  {
    id: '3',
    title: 'Cozy Mountain Cabin',
    location: 'Aspen, CO',
    price: 350,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400',
  },
  {
    id: '4',
    title: 'Sunset Beach House',
    location: 'Miami, FL',
    price: 520,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400',
  },
];

export default function PropertiesScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
          Properties
        </Text>
        <Searchbar
          placeholder="Search..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={[styles.searchBar, { backgroundColor: appColors.surface }]}
          inputStyle={{ color: appColors.text }}
          iconColor={appColors.textSecondary}
          placeholderTextColor={appColors.textSecondary}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filtersRow}
        contentContainerStyle={{ paddingHorizontal: 20 }}
      >
        {filters.map((filter) => (
          <Chip
            key={filter}
            selected={activeFilter === filter}
            onPress={() => setActiveFilter(filter)}
            style={[
              styles.filterChip,
              {
                backgroundColor:
                  activeFilter === filter ? appColors.primary : appColors.surface,
                borderColor: appColors.border,
              },
            ]}
            textStyle={{
              color: activeFilter === filter ? appColors.textOnPrimary : appColors.text,
            }}
          >
            {filter}
          </Chip>
        ))}
      </ScrollView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.grid}
      >
        <View style={styles.gridRow}>
          {properties.slice(0, 2).map((property) => (
            <TouchableOpacity
              key={property.id}
              onPress={() => navigation?.navigate('PropertyDetail', { id: property.id })}
              style={styles.gridItem}
            >
              <Card style={[styles.propertyCard, { backgroundColor: appColors.card }]}>
                <Card.Cover source={{ uri: property.image }} style={styles.cardImage} />
                <Card.Content style={styles.cardContent}>
                  <Text
                    variant="titleSmall"
                    style={{ color: appColors.text }}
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
                        /n
                      </Text>
                    </Text>
                    <View style={styles.rating}>
                      <Icon source="star" size={14} color={appColors.accent} />
                      <Text variant="bodySmall" style={{ color: appColors.text }}>
                        {property.rating}
                      </Text>
                    </View>
                  </View>
                </Card.Content>
              </Card>
            </TouchableOpacity>
          ))}
        </View>
        <View style={styles.gridRow}>
          {properties.slice(2, 4).map((property) => (
            <TouchableOpacity
              key={property.id}
              onPress={() => navigation?.navigate('PropertyDetail', { id: property.id })}
              style={styles.gridItem}
            >
              <Card style={[styles.propertyCard, { backgroundColor: appColors.card }]}>
                <Card.Cover source={{ uri: property.image }} style={styles.cardImage} />
                <Card.Content style={styles.cardContent}>
                  <Text
                    variant="titleSmall"
                    style={{ color: appColors.text }}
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
                        /n
                      </Text>
                    </Text>
                    <View style={styles.rating}>
                      <Icon source="star" size={14} color={appColors.accent} />
                      <Text variant="bodySmall" style={{ color: appColors.text }}>
                        {property.rating}
                      </Text>
                    </View>
                  </View>
                </Card.Content>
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
    paddingBottom: 12,
  },
  title: {
    fontWeight: '700',
    marginBottom: 12,
  },
  searchBar: {
    borderRadius: 12,
    elevation: 0,
  },
  filtersRow: {
    marginBottom: 12,
  },
  filterChip: {
    marginRight: 8,
  },
  grid: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  gridItem: {
    width: cardWidth,
  },
  propertyCard: {
    borderRadius: 12,
    elevation: 2,
  },
  cardImage: {
    height: 120,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  cardContent: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 6,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
});
