import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Text, Button, Divider } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const defaultInclusions = [
  'Living Room Cleaning',
  'Kitchen Cleaning',
  'Bedroom Cleaning',
  'Bathroom Cleaning',
  'Floor Mopping',
  'Dusting',
];

export default function ServiceDetailScreen({ route, navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { name, price, description } = route.params as {
    name: string;
    price: number;
    description: string;
  };

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <TouchableOpacity onPress={() => navigation?.goBack()}>
            <Icon source="arrow-left" size={24} color={appColors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.section}>
          <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
            {name}
          </Text>
          <Text variant="bodyMedium" style={[styles.description, { color: appColors.textSecondary }]}>
            {description}
          </Text>
        </View>

        <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

        <View style={styles.section}>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            What's Included
          </Text>
          {defaultInclusions.map((item, index) => (
            <View key={index} style={styles.inclusionRow}>
              <Icon source="check-circle" size={20} color={appColors.success} />
              <Text variant="bodyMedium" style={{ color: appColors.text, marginLeft: 12 }}>
                {item}
              </Text>
            </View>
          ))}
        </View>

        <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />

        <View style={styles.section}>
          <View style={styles.priceRow}>
            <Text variant="titleLarge" style={[styles.price, { color: appColors.primary }]}>
              ${price}.00/hr
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: appColors.surface, borderTopColor: appColors.border }]}>
        <Button
          mode="contained"
          buttonColor={appColors.primary}
          textColor={appColors.textOnPrimary}
          style={styles.bookButton}
          contentStyle={styles.buttonContent}
          labelStyle={styles.buttonLabel}
          onPress={() =>
            navigation?.navigate('ServiceCheckout', { name, price, description })
          }
        >
          Book Service Now
        </Button>
        <Button
          mode="outlined"
          textColor={appColors.primary}
          style={[styles.messageButton, { borderColor: appColors.primary }]}
          contentStyle={styles.buttonContent}
          labelStyle={styles.buttonLabel}
          onPress={() => {}}
        >
          Message Us
        </Button>
      </View>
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
  section: {
    paddingHorizontal: 20,
    marginTop: 16,
  },
  title: {
    fontWeight: '700',
    marginBottom: 8,
  },
  description: {
    lineHeight: 22,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 12,
  },
  divider: {
    marginVertical: 20,
    marginHorizontal: 20,
  },
  inclusionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontWeight: '700',
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    gap: 8,
  },
  bookButton: {
    borderRadius: 12,
  },
  messageButton: {
    borderRadius: 12,
  },
  buttonContent: {
    height: 48,
  },
  buttonLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
});
