import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Switch } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

export default function NotificationSettingsScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [pushEnabled, setPushEnabled] = React.useState(true);

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
          Notification
        </Text>
      </View>
      <View style={styles.content}>
        <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
          Default Notification Actions
        </Text>
        <View style={[styles.menuItem, { borderBottomColor: appColors.border }]}>
          <Text variant="bodyMedium" style={{ color: appColors.text, flex: 1 }}>
            You want to receive push notifications.
          </Text>
          <Switch
            value={pushEnabled}
            onValueChange={setPushEnabled}
            color={appColors.primary}
          />
        </View>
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
  title: {
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
});
