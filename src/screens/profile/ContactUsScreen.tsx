import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const featuredResources = [
  { title: 'Emergency Maintenance Contact', date: 'May 1, 2024' },
  { title: 'Sparc Guest Key', date: 'May 1, 2024' },
  { title: 'Resident Internet User Guide', date: 'May 1, 2024' },
];

const additionalResources = [
  { title: 'Evacuation Maps', date: 'May 1, 2024' },
  { title: 'Officer Contact', date: 'May 1, 2024' },
];

export default function ContactUsScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
          Contact Us
        </Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.section}>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Featured Resources
          </Text>
          {featuredResources.map((item, index) => (
            <TouchableOpacity
              key={item.title}
              style={[
                styles.resourceItem,
                { borderBottomColor: appColors.border },
                index === featuredResources.length - 1 && { borderBottomWidth: 0 },
              ]}
              onPress={() => {}}
            >
              <View style={styles.resourceContent}>
                <Text variant="bodyMedium" style={{ color: appColors.text }}>
                  {item.title}
                </Text>
                <Text variant="bodySmall" style={{ color: appColors.textSecondary, marginTop: 2 }}>
                  {item.date}
                </Text>
              </View>
              <Icon source="chevron-right" size={22} color={appColors.disabledText} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Additional Resources
          </Text>
          {additionalResources.map((item, index) => (
            <TouchableOpacity
              key={item.title}
              style={[
                styles.resourceItem,
                { borderBottomColor: appColors.border },
                index === additionalResources.length - 1 && { borderBottomWidth: 0 },
              ]}
              onPress={() => {}}
            >
              <View style={styles.resourceContent}>
                <Text variant="bodyMedium" style={{ color: appColors.text }}>
                  {item.title}
                </Text>
                <Text variant="bodySmall" style={{ color: appColors.textSecondary, marginTop: 2 }}>
                  {item.date}
                </Text>
              </View>
              <Icon source="chevron-right" size={22} color={appColors.disabledText} />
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
    paddingBottom: 16,
  },
  title: {
    fontWeight: '700',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 12,
  },
  resourceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  resourceContent: {
    flex: 1,
  },
});
