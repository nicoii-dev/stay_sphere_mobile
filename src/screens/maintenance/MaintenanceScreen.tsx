import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text, Button, FAB } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

export default function MaintenanceScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = React.useState<'open' | 'closed'>('open');

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
          Maintenance
        </Text>
      </View>

      <View style={[styles.tabRow, { paddingHorizontal: 20 }]}>
        <TouchableOpacity
          style={[
            styles.tab,
            {
              backgroundColor: activeTab === 'open' ? appColors.primary : appColors.surface,
              borderColor: appColors.border,
            },
          ]}
          onPress={() => setActiveTab('open')}
        >
          <Text
            variant="labelLarge"
            style={{
              color: activeTab === 'open' ? appColors.textOnPrimary : appColors.textSecondary,
            }}
          >
            Open
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.tab,
            {
              backgroundColor: activeTab === 'closed' ? appColors.primary : appColors.surface,
              borderColor: appColors.border,
            },
          ]}
          onPress={() => setActiveTab('closed')}
        >
          <Text
            variant="labelLarge"
            style={{
              color: activeTab === 'closed' ? appColors.textOnPrimary : appColors.textSecondary,
            }}
          >
            Closed
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.emptyState}>
        <Icon source="clipboard-text-outline" size={64} color={appColors.disabledText} />
        <Text
          variant="titleMedium"
          style={[styles.emptyTitle, { color: appColors.textSecondary }]}
        >
          No tickets found
        </Text>
        <Text variant="bodyMedium" style={{ color: appColors.disabledText }}>
          Please try again later
        </Text>
      </View>

      <FAB
        icon="plus"
        label="New Ticket"
        style={[styles.fab, { backgroundColor: appColors.primary }]}
        color={appColors.textOnPrimary}
        onPress={() => navigation?.navigate('NewTicket')}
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
    paddingBottom: 16,
  },
  title: {
    fontWeight: '700',
  },
  tabRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    marginTop: 16,
    marginBottom: 4,
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    borderRadius: 16,
  },
});
