import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { Text, Button, Divider, Avatar, Card, Chip } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const { width } = Dimensions.get('window');

export default function EventDetailScreen({ navigation, route }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const event = route?.params?.event ?? {};
  const [quantity, setQuantity] = React.useState(1);

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <View style={[styles.imagePlaceholder, { backgroundColor: appColors.primaryLight + '30' }]}>
            <Icon source={event.icon || 'calendar-star'} size={64} color={appColors.primary} />
          </View>
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: appColors.surface }]}
            onPress={() => navigation?.goBack()}
          >
            <Icon source="arrow-left" size={24} color={appColors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
            {event.title || 'Event Title'}
          </Text>

          <View style={styles.infoRow}>
            <Icon source="map-marker" size={18} color={appColors.textSecondary} />
            <Text variant="bodyMedium" style={{ color: appColors.textSecondary, marginLeft: 6 }}>
              {event.location || 'Location'}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <Icon source="calendar" size={18} color={appColors.textSecondary} />
            <Text variant="bodyMedium" style={{ color: appColors.textSecondary, marginLeft: 6 }}>
              {event.date ? `${event.date} · ${event.time}` : 'Date & Time'}
            </Text>
          </View>

          <View style={[styles.spotsBadge, { backgroundColor: appColors.success + '20' }]}>
            <Icon source="account" size={16} color={appColors.success} />
            <Text variant="bodySmall" style={{ color: appColors.success, marginLeft: 4 }}>
              12 spots left
            </Text>
          </View>

          <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            About
          </Text>
          <Text variant="bodyMedium" style={{ color: appColors.textSecondary, lineHeight: 22 }}>
            Join us for an exciting {event.title} event at the {event.location}. This is a great
            opportunity to connect with neighbors and enjoy our community amenities.
          </Text>

          <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Event Host
          </Text>
          <View style={styles.hostRow}>
            <Avatar.Text
              size={48}
              label="JM"
              style={{ backgroundColor: appColors.primary }}
              color={appColors.textOnPrimary}
            />
            <View style={styles.hostInfo}>
              <Text variant="titleSmall" style={{ color: appColors.text }}>
                Jessica Martinez
              </Text>
              <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
                Community Manager
              </Text>
            </View>
            <Button
              mode="outlined"
              style={[styles.messageButton, { borderColor: appColors.primary }]}
              textColor={appColors.primary}
              onPress={() => {}}
            >
              Message host
            </Button>
          </View>

          <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Quantity
          </Text>
          <View style={styles.quantityRow}>
            <TouchableOpacity
              style={[styles.quantityBtn, { backgroundColor: appColors.surfaceVariant }]}
              onPress={() => setQuantity(Math.max(1, quantity - 1))}
            >
              <Icon source="minus" size={20} color={appColors.text} />
            </TouchableOpacity>
            <Text variant="titleMedium" style={[styles.quantityValue, { color: appColors.text }]}>
              {quantity}
            </Text>
            <TouchableOpacity
              style={[styles.quantityBtn, { backgroundColor: appColors.surfaceVariant }]}
              onPress={() => setQuantity(quantity + 1)}
            >
              <Icon source="plus" size={20} color={appColors.text} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: appColors.surface, borderTopColor: appColors.border }]}>
        <Button
          mode="contained"
          style={[styles.joinButton, { backgroundColor: appColors.primary }]}
          labelStyle={{ color: appColors.textOnPrimary, fontSize: 16 }}
          onPress={() => {}}
        >
          Join Event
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
  imagePlaceholder: {
    width,
    height: 260,
    justifyContent: 'center',
    alignItems: 'center',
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
  title: {
    fontWeight: '700',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  spotsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 8,
  },
  divider: {
    marginVertical: 20,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 12,
  },
  hostRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  hostInfo: {
    flex: 1,
  },
  messageButton: {
    borderRadius: 8,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  quantityBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityValue: {
    fontWeight: '600',
    minWidth: 24,
    textAlign: 'center',
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  joinButton: {
    borderRadius: 12,
  },
});
