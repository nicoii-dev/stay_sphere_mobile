import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Chip } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const categories = [
  'Neighborhood Partners',
  'Club Lincoln',
  'Instant Delivery',
  'Moving Storage',
  'Travel & Hospitality',
  'Health & Wellness',
];

export default function CommunityOffersScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
            Community Offers
          </Text>
          <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
            Accessible for all residents.
          </Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
          {categories.map((cat) => (
            <Chip
              key={cat}
              mode="outlined"
              style={[styles.chip, { borderColor: appColors.border }]}
              textStyle={{ color: appColors.text }}
              onPress={() => {}}
            >
              {cat}
            </Chip>
          ))}
        </ScrollView>
        <View style={styles.placeholder}>
          <Text variant="bodyLarge" style={{ color: appColors.textSecondary }}>
            Content coming soon
          </Text>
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
  title: {
    fontWeight: '700',
    marginBottom: 4,
  },
  categoriesContainer: {
    paddingLeft: 20,
    marginBottom: 24,
  },
  chip: {
    marginRight: 8,
  },
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 20,
  },
});
