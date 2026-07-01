import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Text, Card, Divider } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const events = [
  { id: '1', title: 'Pool Party', date: 'Mon, Apr 18', time: '1:00PM - 3:00PM', location: 'Swimming Pool', icon: 'pool' },
  { id: '2', title: 'Iyengar Yoga', date: 'Tue, Apr 19', time: '9:00AM - 10:00AM', location: 'Yoga Lawn', icon: 'yoga' },
  { id: '3', title: 'Tybody Tone up', date: 'Wed, Apr 20', time: '10:30AM - 11:30AM', location: 'Fitness Room', icon: 'dumbbell' },
  { id: '4', title: 'Dodge Ball', date: 'Thu, Apr 21', time: '2:00PM - 4:00PM', location: 'Annex', icon: 'volleyball' },
  { id: '5', title: 'Club Room', date: 'Fri, Apr 22', time: '6:00PM - 9:00PM', location: 'Club Room', icon: 'seat-outline' },
  { id: '6', title: 'Restorative Yoga', date: 'Sat, Apr 23', time: '8:00AM - 9:30AM', location: 'Wellness Room', icon: 'meditation' },
];

export default function EventsScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();

  const renderEvent = ({ item }: any) => (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => navigation?.navigate('EventDetail', { event: item })}
    >
      <Card style={[styles.eventCard, { backgroundColor: appColors.card }]}>
        <View style={styles.eventRow}>
          <View style={[styles.eventIcon, { backgroundColor: appColors.primaryLight + '20' }]}>
            <Icon source={item.icon as any} size={28} color={appColors.primary} />
          </View>
          <View style={styles.eventInfo}>
            <Text variant="titleSmall" style={[styles.eventTitle, { color: appColors.text }]}>
              {item.title}
            </Text>
            <View style={styles.eventMeta}>
              <Icon source="calendar" size={14} color={appColors.textSecondary} />
              <Text variant="bodySmall" style={{ color: appColors.textSecondary, marginLeft: 4 }}>
                {item.date} · {item.time}
              </Text>
            </View>
            <View style={styles.eventMeta}>
              <Icon source="map-marker" size={14} color={appColors.textSecondary} />
              <Text variant="bodySmall" style={{ color: appColors.textSecondary, marginLeft: 4 }}>
                {item.location}
              </Text>
            </View>
          </View>
          <Icon source="chevron-right" size={20} color={appColors.disabledText} />
        </View>
      </Card>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text variant="headlineMedium" style={[styles.title, { color: appColors.text }]}>
          Events
        </Text>
        <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
          Elden Galleria Events
        </Text>
      </View>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={renderEvent}
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  title: {
    fontWeight: '700',
    marginBottom: 4,
  },
  eventCard: {
    borderRadius: 12,
    padding: 16,
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  eventIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
  },
  eventInfo: {
    flex: 1,
    gap: 4,
  },
  eventTitle: {
    fontWeight: '600',
  },
  eventMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
