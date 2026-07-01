import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, Avatar } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

export default function PartnerDetailScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <View style={styles.logoContainer}>
            <Avatar.Icon
              size={80}
              icon="handshake"
              style={{ backgroundColor: appColors.primaryLight }}
              color={appColors.primary}
            />
          </View>
          <View style={[styles.discountBadge, { backgroundColor: appColors.success + '20' }]}>
            <Text variant="labelLarge" style={{ color: appColors.success, fontWeight: '700' }}>
              50% off your first month
            </Text>
          </View>
          <Text variant="headlineMedium" style={[styles.partnerName, { color: appColors.text }]}>
            amenify
          </Text>
          <Text variant="bodyMedium" style={[styles.description, { color: appColors.textSecondary }]}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </Text>
          <Button
            mode="contained"
            style={styles.learnMore}
            buttonColor={appColors.primary}
            textColor={appColors.textOnPrimary}
            onPress={() => {}}
          >
            Learn more
          </Button>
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
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: 16,
  },
  discountBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 16,
  },
  partnerName: {
    fontWeight: '700',
    marginBottom: 16,
  },
  description: {
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  learnMore: {
    borderRadius: 8,
    paddingHorizontal: 32,
  },
});
