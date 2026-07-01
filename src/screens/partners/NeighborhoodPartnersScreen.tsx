import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Button } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

const partners = [
  {
    name: 'Sparc x Amenify',
    discount: '50% off your first month',
    poweredBy: 'Powered by Amenify',
  },
  {
    name: 'Sparc x Coffeepot',
    discount: '20% off',
    poweredBy: 'Powered by Coffeepot',
  },
];

export default function NeighborhoodPartnersScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
            Neighborhood Partners
          </Text>
        </View>
        {partners.map((partner, index) => (
          <Card key={index} style={[styles.card, { backgroundColor: appColors.card }]}>
            <Card.Content>
              <Text variant="titleMedium" style={[styles.partnerName, { color: appColors.text }]}>
                {partner.name}
              </Text>
              <Text variant="headlineSmall" style={[styles.discount, { color: appColors.primary }]}>
                {partner.discount}
              </Text>
              <View style={[styles.badge, { backgroundColor: appColors.primaryLight + '20' }]}>
                <Text variant="labelSmall" style={{ color: appColors.primary }}>
                  {partner.poweredBy}
                </Text>
              </View>
              <Button
                mode="contained"
                style={styles.learnMore}
                buttonColor={appColors.primary}
                textColor={appColors.textOnPrimary}
                onPress={() => {}}
              >
                Learn more
              </Button>
            </Card.Content>
          </Card>
        ))}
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
  card: {
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 12,
    elevation: 2,
  },
  partnerName: {
    fontWeight: '600',
    marginBottom: 8,
  },
  discount: {
    fontWeight: '700',
    marginBottom: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 12,
  },
  learnMore: {
    borderRadius: 8,
  },
});
