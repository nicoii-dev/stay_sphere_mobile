import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Divider } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const notifications = [
  {
    id: '1',
    type: 'booking',
    title: 'Booking Confirmed',
    message: 'Your booking at Beachfront Paradise has been confirmed.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '2',
    type: 'payment',
    title: 'Payment Successful',
    message: 'Payment of $2,250 for Beachfront Paradise was successful.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '3',
    type: 'message',
    title: 'New Message from Host',
    message: 'Sarah has sent you a message about your upcoming stay.',
    time: '5 hours ago',
    read: false,
  },
  {
    id: '4',
    type: 'system',
    title: 'Welcome to StaySphere',
    message: 'Thank you for joining! Start exploring properties near you.',
    time: '1 day ago',
    read: true,
  },
  {
    id: '5',
    type: 'booking',
    title: 'Booking Reminder',
    message: 'Your stay at Mountain Cabin starts in 3 days.',
    time: '2 days ago',
    read: true,
  },
];

const typeIcons: Record<string, string> = {
  booking: 'calendar-check',
  payment: 'credit-card',
  message: 'message-text',
  system: 'information',
};

const typeColors: Record<string, string> = {
  booking: '#4F46E5',
  payment: '#10B981',
  message: '#3B82F6',
  system: '#F59E0B',
};

export default function NotificationsScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <View style={styles.headerRow}>
          <TouchableOpacity onPress={() => navigation?.goBack()}>
            <Icon source="arrow-left" size={24} color={appColors.text} />
          </TouchableOpacity>
          <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
            Notifications
          </Text>
          <TouchableOpacity>
            <Text variant="bodyMedium" style={{ color: appColors.primary }}>
              Mark All Read
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {notifications.map((notif, index) => (
          <TouchableOpacity key={notif.id}>
            <View style={styles.notifItem}>
              <View
                style={[
                  styles.iconContainer,
                  { backgroundColor: typeColors[notif.type] + '15' },
                ]}
              >
                <Icon
                  source={typeIcons[notif.type] as any}
                  size={22}
                  color={typeColors[notif.type]}
                />
              </View>
              <View style={styles.notifContent}>
                <View style={styles.notifHeader}>
                  <Text
                    variant="bodyMedium"
                    style={[
                      styles.notifTitle,
                      { color: appColors.text },
                      !notif.read && { fontWeight: '700' },
                    ]}
                  >
                    {notif.title}
                  </Text>
                  {!notif.read && (
                    <View
                      style={[styles.unreadDot, { backgroundColor: appColors.primary }]}
                    />
                  )}
                </View>
                <Text
                  variant="bodySmall"
                  style={{ color: appColors.textSecondary }}
                  numberOfLines={2}
                >
                  {notif.message}
                </Text>
                <Text variant="bodySmall" style={{ color: appColors.disabledText, marginTop: 4 }}>
                  {notif.time}
                </Text>
              </View>
            </View>
            {index < notifications.length - 1 && (
              <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />
            )}
          </TouchableOpacity>
        ))}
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
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontWeight: '700',
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  notifItem: {
    flexDirection: 'row',
    paddingVertical: 16,
    gap: 14,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notifContent: {
    flex: 1,
  },
  notifHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  notifTitle: {
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  divider: {
    marginLeft: 58,
  },
});
