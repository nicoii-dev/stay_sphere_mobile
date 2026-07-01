import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Card, Chip } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

export default function MyBookingsScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = React.useState('Upcoming');

  const tabs = ['Upcoming', 'All'];

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
            My Bookings
          </Text>
        </View>
        <View style={styles.tabContainer}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                {
                  borderBottomColor: activeTab === tab ? appColors.primary : 'transparent',
                  borderBottomWidth: 2,
                },
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <Text
                variant="bodyMedium"
                style={{
                  color: activeTab === tab ? appColors.primary : appColors.textSecondary,
                  fontWeight: activeTab === tab ? '600' : '400',
                }}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Card style={[styles.bookingCard, { backgroundColor: appColors.card }]}>
          <Card.Content>
            <Text variant="titleMedium" style={[styles.bookingTitle, { color: appColors.text }]}>
              Pool Party
            </Text>
            <Text variant="bodyMedium" style={{ color: appColors.textSecondary, marginBottom: 8 }}>
              Mon, Apr 18 · 21:00 PM
            </Text>
            <View style={styles.tags}>
              <Chip
                mode="flat"
                style={[styles.tag, { backgroundColor: appColors.primary + '20' }]}
                textStyle={{ color: appColors.primary, fontSize: 11 }}
              >
                Event
              </Chip>
              <Chip
                mode="flat"
                style={[styles.tag, { backgroundColor: appColors.success + '20' }]}
                textStyle={{ color: appColors.success, fontSize: 11 }}
              >
                FREE
              </Chip>
            </View>
          </Card.Content>
        </Card>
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
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  tab: {
    marginRight: 24,
    paddingBottom: 8,
  },
  bookingCard: {
    marginHorizontal: 20,
    borderRadius: 12,
    elevation: 2,
  },
  bookingTitle: {
    fontWeight: '600',
    marginBottom: 4,
  },
  tags: {
    flexDirection: 'row',
    gap: 8,
  },
  tag: {
    height: 24,
  },
});
