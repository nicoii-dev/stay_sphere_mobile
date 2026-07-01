import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

export default function ChangePasswordScreen({ navigation }: any) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [oldPassword, setOldPassword] = React.useState('');
  const [newPassword, setNewPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');

  return (
    <View style={[styles.container, { backgroundColor: appColors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
          <Text variant="headlineSmall" style={[styles.title, { color: appColors.text }]}>
            Change Password
          </Text>
          <Text variant="bodyMedium" style={{ color: appColors.textSecondary, marginTop: 8 }}>
            Set a new password / Create a new password. Ensure it differs from previous ones for security
          </Text>
        </View>
        <View style={styles.form}>
          <TextInput
            label="Old Password"
            value={oldPassword}
            onChangeText={setOldPassword}
            secureTextEntry
            mode="outlined"
            style={styles.input}
            outlineColor={appColors.border}
            activeOutlineColor={appColors.primary}
            textColor={appColors.text}
          />
          <TextInput
            label="New Password"
            value={newPassword}
            onChangeText={setNewPassword}
            secureTextEntry
            mode="outlined"
            style={styles.input}
            outlineColor={appColors.border}
            activeOutlineColor={appColors.primary}
            textColor={appColors.text}
          />
          <TextInput
            label="Confirm New Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            mode="outlined"
            style={styles.input}
            outlineColor={appColors.border}
            activeOutlineColor={appColors.primary}
            textColor={appColors.text}
          />
          <Button
            mode="contained"
            style={styles.button}
            buttonColor={appColors.primary}
            textColor={appColors.textOnPrimary}
            onPress={() => {}}
          >
            Update Password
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
    paddingBottom: 24,
  },
  title: {
    fontWeight: '700',
  },
  form: {
    paddingHorizontal: 20,
  },
  input: {
    marginBottom: 16,
    backgroundColor: 'transparent',
  },
  button: {
    borderRadius: 8,
    marginTop: 8,
  },
});
