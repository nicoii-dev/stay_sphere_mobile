import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Button, TextInput } from 'react-native-paper';
import Icon from '../../components/AppIcon';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

export default function AddCardScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
          Payment Method
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <TextInput
          mode="outlined"
          label="Card number"
          placeholder="0000 0000 0000 0000"
          placeholderTextColor={appColors.disabledText}
          left={<TextInput.Icon icon="credit-card" />}
          style={[styles.input, { backgroundColor: appColors.surface }]}
          outlineColor={appColors.border}
          activeOutlineColor={appColors.primary}
          contentStyle={{ color: appColors.text }}
        />

        <View style={styles.row}>
          <TextInput
            mode="outlined"
            label="Expiry (MM/YY)"
            placeholder="MM/YY"
            placeholderTextColor={appColors.disabledText}
            style={[styles.inputHalf, { backgroundColor: appColors.surface }]}
            outlineColor={appColors.border}
            activeOutlineColor={appColors.primary}
            contentStyle={{ color: appColors.text }}
          />
          <TextInput
            mode="outlined"
            label="CVC"
            placeholder="CVC"
            placeholderTextColor={appColors.disabledText}
            style={[styles.inputHalf, { backgroundColor: appColors.surface }]}
            outlineColor={appColors.border}
            activeOutlineColor={appColors.primary}
            contentStyle={{ color: appColors.text }}
          />
        </View>

        <TextInput
          mode="outlined"
          label="Country"
          placeholder="Country"
          placeholderTextColor={appColors.disabledText}
          style={[styles.input, { backgroundColor: appColors.surface }]}
          outlineColor={appColors.border}
          activeOutlineColor={appColors.primary}
          contentStyle={{ color: appColors.text }}
        />

        <TextInput
          mode="outlined"
          label="Postal Code"
          placeholder="Postal Code"
          placeholderTextColor={appColors.disabledText}
          style={[styles.input, { backgroundColor: appColors.surface }]}
          outlineColor={appColors.border}
          activeOutlineColor={appColors.primary}
          contentStyle={{ color: appColors.text }}
        />

        <View style={styles.noteRow}>
          <Icon source="shield-check" size={20} color={appColors.success} />
          <Text variant="bodySmall" style={{ color: appColors.textSecondary, marginLeft: 8, flex: 1 }}>
            Your card details will be saved securely.
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { backgroundColor: appColors.surface, borderTopColor: appColors.border }]}>
        <Button
          mode="contained"
          style={[styles.doneButton, { backgroundColor: appColors.primary }]}
          labelStyle={{ color: appColors.textOnPrimary, fontSize: 16 }}
          contentStyle={styles.buttonContent}
          onPress={() => {}}
        >
          Done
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
    paddingBottom: 12,
  },
  title: {
    fontWeight: '700',
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  input: {
    marginBottom: 16,
    borderRadius: 8,
  },
  inputHalf: {
    flex: 1,
    borderRadius: 8,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  noteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  doneButton: {
    borderRadius: 12,
  },
  buttonContent: {
    height: 48,
  },
});
