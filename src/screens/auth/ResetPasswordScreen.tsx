import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Text, TextInput, Button, HelperText } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

interface ResetPasswordScreenProps {
  onSuccess: () => void;
  onBack: () => void;
}

export default function ResetPasswordScreen({ onSuccess, onBack }: ResetPasswordScreenProps) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [secureText, setSecureText] = useState(true);
  const [secureConfirmText, setSecureConfirmText] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const passwordError = submitted && password.length > 0 && password.length < 8;
  const confirmError = submitted && confirmPassword.length > 0 && password !== confirmPassword;
  const isValid = password.length >= 8 && password === confirmPassword;

  const handleReset = async () => {
    setSubmitted(true);
    if (!isValid) return;
    setSubmitting(true);
    await new Promise<void>((resolve) => setTimeout(resolve, 1000));
    setSubmitting(false);
    onSuccess();
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: appColors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 60 }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text variant="displaySmall" style={[styles.brand, { color: appColors.primary }]}>
            StaySphere
          </Text>
          <Text variant="headlineMedium" style={[styles.title, { color: appColors.text }]}>
            Reset password
          </Text>
          <Text variant="bodyLarge" style={{ color: appColors.textSecondary }}>
            Please type something you'll remember
          </Text>
        </View>

        <View style={styles.form}>
          <View>
            <TextInput
              label="New password"
              value={password}
              onChangeText={setPassword}
              mode="outlined"
              secureTextEntry={secureText}
              error={passwordError}
              style={styles.input}
              outlineStyle={{ borderRadius: 12, borderColor: appColors.border }}
              activeOutlineColor={appColors.primary}
              right={
                <TextInput.Icon
                  icon={secureText ? 'eye-off' : 'eye'}
                  onPress={() => setSecureText(!secureText)}
                />
              }
            />
            <HelperText type="info" visible style={styles.helperText}>
              must be 8 characters
            </HelperText>
            {passwordError && (
              <HelperText type="error" visible style={styles.helperText}>
                Password must be at least 8 characters
              </HelperText>
            )}
          </View>

          <View>
            <TextInput
              label="Confirm new password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              mode="outlined"
              secureTextEntry={secureConfirmText}
              error={confirmError}
              style={styles.input}
              outlineStyle={{ borderRadius: 12, borderColor: appColors.border }}
              activeOutlineColor={appColors.primary}
              right={
                <TextInput.Icon
                  icon={secureConfirmText ? 'eye-off' : 'eye'}
                  onPress={() => setSecureConfirmText(!secureConfirmText)}
                />
              }
            />
            <HelperText type="info" visible style={styles.helperText}>
              repeat password
            </HelperText>
            {confirmError && (
              <HelperText type="error" visible style={styles.helperText}>
                Passwords do not match
              </HelperText>
            )}
          </View>

          <Button
            mode="contained"
            onPress={handleReset}
            loading={submitting}
            disabled={submitting}
            style={[styles.button, { backgroundColor: appColors.primary }]}
            labelStyle={{ color: appColors.textOnPrimary, fontSize: 16 }}
            contentStyle={styles.buttonContent}
          >
            Reset password
          </Button>
        </View>

        <View style={styles.footer}>
          <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
            Already have an account?{' '}
          </Text>
          <TouchableOpacity onPress={onBack}>
            <Text variant="bodyMedium" style={{ color: appColors.primary, fontWeight: '600' }}>
              Log in
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  header: {
    marginBottom: 40,
  },
  brand: {
    fontWeight: '800',
    marginBottom: 8,
  },
  title: {
    fontWeight: '700',
    marginBottom: 8,
  },
  form: {
    gap: 16,
  },
  input: {
    backgroundColor: 'transparent',
  },
  helperText: {
    marginBottom: 4,
  },
  button: {
    borderRadius: 12,
    marginTop: 8,
  },
  buttonContent: {
    paddingVertical: 6,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 40,
  },
});
