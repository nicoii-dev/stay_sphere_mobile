import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Text, Searchbar, Chip, Card } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const recentSearches = [
  'Beachfront villas in Malibu',
  'Downtown apartments NYC',
  'Mountain cabins Colorado',
];

const suggestions = [
  'Miami Beach',
  'Los Angeles',
  'Aspen',
  'Lake Tahoe',
  'Chicago',
];

export default function SearchScreen() {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
          Search
        </Text>
        <Searchbar
          placeholder="Where to?"
          value={query}
          onChangeText={setQuery}
          style={[styles.searchBar, { backgroundColor: appColors.surface }]}
          inputStyle={{ color: appColors.text }}
          iconColor={appColors.textSecondary}
          placeholderTextColor={appColors.textSecondary}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {!query ? (
          <>
            <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
              Recent Searches
            </Text>
            {recentSearches.map((search, index) => (
              <TouchableOpacity
                key={index}
                style={styles.recentItem}
                onPress={() => setQuery(search)}
              >
                <Icon source="history" size={20} color={appColors.textSecondary} />
                <Text
                  variant="bodyMedium"
                  style={{ color: appColors.text, marginLeft: 12, flex: 1 }}
                  numberOfLines={1}
                >
                  {search}
                </Text>
                <Icon source="close" size={18} color={appColors.disabledText} />
              </TouchableOpacity>
            ))}

            <Text
              variant="titleMedium"
              style={[styles.sectionTitle, { color: appColors.text, marginTop: 32 }]}
            >
              Popular Destinations
            </Text>
            <View style={styles.suggestionsGrid}>
              {suggestions.map((suggestion) => (
                <Chip
                  key={suggestion}
                  mode="outlined"
                  style={[styles.suggestionChip, { borderColor: appColors.border }]}
                  textStyle={{ color: appColors.text }}
                  onPress={() => setQuery(suggestion)}
                  icon="map-marker"
                >
                  {suggestion}
                </Chip>
              ))}
            </View>
          </>
        ) : (
          <View style={styles.results}>
            <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
              Showing results for "{query}"
            </Text>
            {[1, 2, 3].map((item) => (
              <Card
                key={item}
                style={[styles.resultCard, { backgroundColor: appColors.card }]}
              >
                <View style={styles.resultRow}>
                  <View
                    style={[
                      styles.resultImage,
                      { backgroundColor: appColors.surfaceVariant },
                    ]}
                  />
                  <View style={styles.resultInfo}>
                    <Text variant="titleSmall" style={{ color: appColors.text }}>
                      Property {item}
                    </Text>
                    <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                      Location
                    </Text>
                    <Text
                      variant="titleSmall"
                      style={{ color: appColors.primary, marginTop: 4 }}
                    >
                      $280/night
                    </Text>
                  </View>
                </View>
              </Card>
            ))}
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
    marginBottom: 16,
  },
  searchBar: {
    borderRadius: 12,
    elevation: 0,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 16,
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  suggestionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  suggestionChip: {
    marginBottom: 4,
  },
  results: {
    paddingTop: 16,
  },
  resultCard: {
    marginTop: 12,
    borderRadius: 12,
    padding: 12,
  },
  resultRow: {
    flexDirection: 'row',
    gap: 12,
  },
  resultImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  resultInfo: {
    flex: 1,
    justifyContent: 'center',
  },
});
