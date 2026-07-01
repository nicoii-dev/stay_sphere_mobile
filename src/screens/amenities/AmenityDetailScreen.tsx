import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Text, Button, Divider, List } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const rules = [
  'No outside food or drinks allowed',
  'Please clean up after use',
  'Respect quiet hours',
  'Maximum capacity may apply',
  'Children must be supervised',
];

export default function AmenityDetailScreen({ navigation, route }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { name } = route?.params ?? { name: 'Amenity' };

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <TouchableOpacity
          style={[styles.backBtn, { marginTop: insets.top + 16 }]}
          onPress={() => navigation?.goBack()}
        >
          <Icon source="arrow-left" size={24} color={appColors.text} />
        </TouchableOpacity>

        <View style={styles.content}>
          <View style={[styles.iconLarge, { backgroundColor: appColors.primaryLight + '20' }]}>
            <Icon source={route?.params?.icon || 'sofa'} size={40} color={appColors.primary} />
          </View>
          <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
            {name}
          </Text>

          <View style={styles.priceRow}>
            <Text variant="titleLarge" style={{ color: appColors.primary, fontWeight: '700' }}>
              Free
            </Text>
            <Text variant="bodySmall" style={{ color: appColors.textSecondary, marginLeft: 8 }}>
              1 hour min, 2 hours max
            </Text>
          </View>

          <Button
            mode="outlined"
            icon="message-text-outline"
            style={[styles.messageBtn, { borderColor: appColors.primary }]}
            textColor={appColors.primary}
            onPress={() => {}}
          >
            Message management
          </Button>

          <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Description
          </Text>
          <Text variant="bodyMedium" style={{ color: appColors.textSecondary, lineHeight: 22 }}>
            Our {name} is available for residents to enjoy. This space is perfect for gatherings,
            events, or simply relaxing with friends and family. Please review the rules and
            guidelines before booking.
          </Text>

          <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Hours
          </Text>
          <View style={[styles.hoursCard, { backgroundColor: appColors.surfaceVariant }]}>
            <Icon source="clock-outline" size={20} color={appColors.primary} />
            <Text variant="bodyMedium" style={{ color: appColors.text, marginLeft: 12, flex: 1 }}>
              Resident Lounge Hours: 10:00am - 10:00pm
            </Text>
          </View>

          <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Rules
          </Text>
          {rules.map((rule, index) => (
            <View key={index} style={styles.ruleItem}>
              <Icon source="circle" size={6} color={appColors.textSecondary} />
              <Text variant="bodyMedium" style={{ color: appColors.textSecondary, marginLeft: 12 }}>
                {rule}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: appColors.surface, borderTopColor: appColors.border }]}>
        <Button
          mode="contained"
          style={[styles.bookButton, { backgroundColor: appColors.primary }]}
          labelStyle={{ color: appColors.textOnPrimary, fontSize: 16 }}
          onPress={() => navigation?.navigate('AmenityBooking', { name })}
        >
          Select time and date
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 16,
  },
  content: {
    padding: 20,
  },
  iconLarge: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontWeight: '700',
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  messageBtn: {
    borderRadius: 8,
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  divider: {
    marginVertical: 20,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 12,
  },
  hoursCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
  },
  ruleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  bookButton: {
    borderRadius: 12,
  },
});
