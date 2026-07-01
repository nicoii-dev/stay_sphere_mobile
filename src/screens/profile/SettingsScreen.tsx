import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Text, Avatar, Switch } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('');
}

const mainMenuItems = [
  { icon: 'cog-outline', label: 'App Settings', route: 'AppSettings' },
  { icon: 'bell-outline', label: 'Notification', hasSwitch: true, route: 'NotificationSettings' },
  { icon: 'lock-outline', label: 'Change Password', route: 'ChangePassword' },
  { icon: 'account-outline', label: 'Preferred Name', route: 'PreferredName' },
];

const supportMenuItems = [
  { icon: 'shield-account', label: 'Privacy Policy', route: 'PrivacyPolicy' },
  { icon: 'file-document-outline', label: 'Terms of Service', route: 'TermsOfService' },
  { icon: 'delete-outline', label: 'Delete My Account', route: 'DeleteAccount', destructive: true },
];

export default function SettingsScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [notificationEnabled, setNotificationEnabled] = React.useState(true);

  const initials = getInitials('Ty Tiamu');

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', style: 'destructive', onPress: () => {} },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={[styles.profileSection, { paddingTop: insets.top + 40 }]}>
          <Avatar.Text
            size={72}
            label={initials}
            style={{ backgroundColor: appColors.primary }}
            color={appColors.textOnPrimary}
          />
          <Text variant="titleLarge" style={[styles.name, { color: appColors.text }]}>
            Ty Tiamu
          </Text>
          <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
            example@gmail.com
          </Text>
        </View>

        <View style={styles.section}>
          {mainMenuItems.map((item, index) => (
            <TouchableOpacity
              key={item.label}
              style={[
                styles.menuItem,
                { borderBottomColor: appColors.border },
                index === mainMenuItems.length - 1 && { borderBottomWidth: 0 },
              ]}
              onPress={() => navigation?.navigate(item.route)}
            >
              <View style={styles.menuItemLeft}>
                <Icon source={item.icon as any} size={22} color={appColors.text} />
                <Text variant="bodyMedium" style={{ color: appColors.text, marginLeft: 16 }}>
                  {item.label}
                </Text>
              </View>
              {item.hasSwitch ? (
                <Switch
                  value={notificationEnabled}
                  onValueChange={setNotificationEnabled}
                  color={appColors.primary}
                />
              ) : (
                <Icon source="chevron-right" size={22} color={appColors.disabledText} />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          {supportMenuItems.map((item, index) => (
            <TouchableOpacity
              key={item.label}
              style={[
                styles.menuItem,
                { borderBottomColor: appColors.border },
                index === supportMenuItems.length - 1 && { borderBottomWidth: 0 },
              ]}
              onPress={() => navigation?.navigate(item.route)}
            >
              <View style={styles.menuItemLeft}>
                <Icon
                  source={item.icon as any}
                  size={22}
                  color={item.destructive ? appColors.error : appColors.text}
                />
                <Text
                  variant="bodyMedium"
                  style={{
                    color: item.destructive ? appColors.error : appColors.text,
                    marginLeft: 16,
                  }}
                >
                  {item.label}
                </Text>
              </View>
              <Icon source="chevron-right" size={22} color={appColors.disabledText} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <View style={[styles.menuItem, { borderBottomColor: appColors.border }]}>
            <View style={styles.menuItemLeft}>
              <Icon source="information-outline" size={22} color={appColors.text} />
              <Text variant="bodyMedium" style={{ color: appColors.text, marginLeft: 16 }}>
                Version
              </Text>
            </View>
            <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
              1.0.0
            </Text>
          </View>
          <TouchableOpacity
            style={[styles.menuItem, { borderBottomWidth: 0 }]}
            onPress={handleLogout}
          >
            <View style={styles.menuItemLeft}>
              <Icon source="logout" size={22} color={appColors.error} />
              <Text variant="bodyMedium" style={{ color: appColors.error, marginLeft: 16 }}>
                Logout
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileSection: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  name: {
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 4,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
