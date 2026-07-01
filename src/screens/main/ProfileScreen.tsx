import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Text, Avatar, Button, Switch } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';
import { useAuthContext } from '../../context/AuthContext';

const menuItems = [
  { icon: 'calendar-check', label: 'My Bookings', route: 'MyBookings' },
  { icon: 'wallet', label: 'My Wallet', route: 'MyWallet' },
  { icon: 'cog', label: 'Settings', route: 'Settings' },
  { icon: 'bell-outline', label: 'Notifications', route: 'Notifications' },
  { icon: 'lock-outline', label: 'Change Password', route: 'ChangePassword' },
  { icon: 'account-edit', label: 'Account Details', route: 'AccountDetails' },
  { icon: 'shield-account', label: 'Privacy Policy', route: 'PrivacyPolicy' },
  { icon: 'file-document-outline', label: 'Terms of Service', route: 'TermsOfService' },
  { icon: 'help-circle-outline', label: 'Contact Us', route: 'ContactUs' },
];

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('');
}

export default function ProfileScreen({ navigation }: any) {
  const { colors: appColors, isDark, setScheme } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuthContext();

  const displayName = user?.name ?? 'Guest';
  const displayEmail = user?.email ?? '';
  const initials = getInitials(displayName);

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: logout },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View style={[styles.header, { paddingTop: insets.top + 60 }]}>
          <View style={styles.avatarContainer}>
            <Avatar.Text
              size={80}
              label={initials}
              style={{ backgroundColor: appColors.primary }}
              color={appColors.textOnPrimary}
            />
            <TouchableOpacity
              style={[styles.editBadge, { backgroundColor: appColors.primary }]}
            >
              <Icon source="camera" size={16} color={appColors.textOnPrimary} />
            </TouchableOpacity>
          </View>
          <Text variant="headlineSmall" style={[styles.name, { color: appColors.text }]}>
            {displayName}
          </Text>
          <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
            {displayEmail}
          </Text>
          <Button
            mode="outlined"
            style={[styles.editButton, { borderColor: appColors.primary }]}
            textColor={appColors.primary}
            onPress={() => {}}
          >
            Edit Profile
          </Button>
        </View>

        <View style={[styles.statsCard, { backgroundColor: appColors.card }]}>
          <View style={styles.statItem}>
            <Text variant="titleLarge" style={{ color: appColors.primary, fontWeight: '700' }}>
              12
            </Text>
            <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
              Bookings
            </Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: appColors.border }]} />
          <View style={styles.statItem}>
            <Text variant="titleLarge" style={{ color: appColors.primary, fontWeight: '700' }}>
              4
            </Text>
            <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
              Reviews
            </Text>
          </View>
          <View style={[styles.statDivider, { backgroundColor: appColors.border }]} />
          <View style={styles.statItem}>
            <Text variant="titleLarge" style={{ color: appColors.primary, fontWeight: '700' }}>
              2
            </Text>
            <Text variant="bodySmall" style={{ color: appColors.textSecondary }}>
              Favorites
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Settings
          </Text>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.label}
              style={[
                styles.menuItem,
                { borderBottomColor: appColors.border },
                index === menuItems.length - 1 && { borderBottomWidth: 0 },
              ]}
              onPress={() => navigation?.navigate(item.route)}
            >
              <View style={styles.menuItemLeft}>
                <Icon source={item.icon as any} size={22} color={appColors.text} />
                <Text variant="bodyMedium" style={{ color: appColors.text, marginLeft: 16 }}>
                  {item.label}
                </Text>
              </View>
              <Icon source="chevron-right" size={22} color={appColors.disabledText} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text variant="titleMedium" style={[styles.sectionTitle, { color: appColors.text }]}>
            Preferences
          </Text>
          <View style={[styles.menuItem, { borderBottomColor: appColors.border }]}>
            <View style={styles.menuItemLeft}>
              <Icon source="theme-light-dark" size={22} color={appColors.text} />
              <Text variant="bodyMedium" style={{ color: appColors.text, marginLeft: 16 }}>
                Dark Mode
              </Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={(val) => setScheme(val ? 'dark' : 'light')}
              color={appColors.primary}
            />
          </View>
        </View>

        <Button
          mode="text"
          style={styles.logoutButton}
          textColor={appColors.error}
          icon="logout"
          onPress={handleLogout}
        >
          Sign Out
        </Button>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  name: {
    fontWeight: '700',
    marginBottom: 4,
  },
  editButton: {
    marginTop: 16,
    borderRadius: 8,
  },
  statsCard: {
    flexDirection: 'row',
    marginHorizontal: 20,
    borderRadius: 12,
    paddingVertical: 20,
    marginBottom: 24,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 32,
    alignSelf: 'center',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  sectionTitle: {
    fontWeight: '600',
    marginBottom: 12,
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
  logoutButton: {
    marginHorizontal: 20,
    marginTop: 8,
  },
});
