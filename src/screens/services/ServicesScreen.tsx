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

const serviceCategories = [
  { id: '1', name: 'Home Cleaning', icon: 'broom', price: 45, description: 'Professional home cleaning service' },
  { id: '2', name: 'Laundry', icon: 'washing-machine', price: 25, description: 'Wash and fold laundry service' },
  { id: '3', name: 'Package Room Pick Up', icon: 'package-variant', price: 10, description: 'Package collection and delivery' },
  { id: '4', name: 'Unit Maintenance', icon: 'wrench', price: 35, description: 'General maintenance and repairs' },
  { id: '5', name: 'Installation Services', icon: 'tools', price: 50, description: 'Professional installation services' },
];

export default function ServicesScreen({ navigation }: any) {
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
            Services
          </Text>
          <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
            Bringing wellness to your doorstep
          </Text>
        </View>

        <View style={styles.grid}>
          {serviceCategories.map((service) => (
            <TouchableOpacity
              key={service.id}
              style={styles.gridItem}
              onPress={() =>
                navigation?.navigate('ServiceDetail', {
                  name: service.name,
                  price: service.price,
                  description: service.description,
                })
              }
            >
              <Card style={[styles.serviceCard, { backgroundColor: appColors.card }]}>
                <View style={styles.iconContainer}>
                  <Icon source={service.icon} size={36} color={appColors.primary} />
                </View>
                <Text
                  variant="titleSmall"
                  style={[styles.serviceName, { color: appColors.text }]}
                  numberOfLines={2}
                >
                  {service.name}
                </Text>
                <Text variant="bodySmall" style={{ color: appColors.primary }}>
                  From ${service.price}/hr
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
    marginBottom: 8,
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
  serviceCard: {
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    elevation: 2,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(79, 70, 229, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  serviceName: {
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 4,
  },
});
