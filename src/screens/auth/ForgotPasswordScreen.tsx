import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

interface ForgotPasswordScreenProps {
  onBack: () => void;
  onSendCode: () => void;
}

export default function ForgotPasswordScreen({ onBack, onSendCode }: ForgotPasswordScreenProps) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSendCode = async () => {
    setSubmitting(true);
    await new Promise<void>((resolve) => setTimeout(resolve, 1000));
    setSubmitting(false);
    onSendCode();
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
            Forgot password?
          </Text>
          <Text variant="bodyLarge" style={{ color: appColors.textSecondary }}>
            Don't worry! It happens. Please enter the email associated with your account.
          </Text>
        </View>

        <View style={styles.form}>
          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
            outlineStyle={{ borderRadius: 12, borderColor: appColors.border }}
            activeOutlineColor={appColors.primary}
          />

          <Button
            mode="contained"
            onPress={handleSendCode}
            loading={submitting}
            disabled={submitting}
            style={[styles.button, { backgroundColor: appColors.primary }]}
            labelStyle={{ color: appColors.textOnPrimary, fontSize: 16 }}
            contentStyle={styles.buttonContent}
          >
            Send code
          </Button>
        </View>

        <View style={styles.footer}>
          <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
            Remember password?{' '}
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
    gap: 24,
  },
  input: {
    backgroundColor: 'transparent',
  },
  button: {
    borderRadius: 12,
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
