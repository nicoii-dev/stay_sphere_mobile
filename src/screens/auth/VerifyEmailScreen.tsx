import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, TextInput as RNTextInput } from 'react-native';
import { Text, TextInput, Button } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme as useAppTheme } from '../../theme';

interface VerifyEmailScreenProps {
  email: string;
  onVerify: () => void;
  onBack: () => void;
}

const OTP_LENGTH = 6;
const COUNTDOWN_SECONDS = 20;

export default function VerifyEmailScreen({ email, onVerify, onBack }: VerifyEmailScreenProps) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [canResend, setCanResend] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const inputRef = useRef<RNTextInput>(null);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [countdown]);

  const handleVerify = async () => {
    setSubmitting(true);
    await new Promise<void>((resolve) => setTimeout(resolve, 1000));
    setSubmitting(false);
    onVerify();
  };

  const handleResend = () => {
    setOtp('');
    setCountdown(COUNTDOWN_SECONDS);
    setCanResend(false);
    inputRef.current?.focus();
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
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
            Please check your email
          </Text>
          <Text variant="bodyLarge" style={{ color: appColors.textSecondary }}>
            We've sent a code to {email}
          </Text>
        </View>

        <View style={styles.form}>
          <TextInput
            ref={inputRef}
            label="Verification code"
            value={otp}
            onChangeText={(text) => setOtp(text.replace(/[^0-9]/g, '').slice(0, OTP_LENGTH))}
            mode="outlined"
            keyboardType="number-pad"
            maxLength={OTP_LENGTH}
            style={styles.input}
            outlineStyle={{ borderRadius: 12, borderColor: appColors.border }}
            activeOutlineColor={appColors.primary}
          />

          <Button
            mode="contained"
            onPress={handleVerify}
            loading={submitting}
            disabled={submitting || otp.length !== OTP_LENGTH}
            style={[styles.button, { backgroundColor: appColors.primary }]}
            labelStyle={{ color: appColors.textOnPrimary, fontSize: 16 }}
            contentStyle={styles.buttonContent}
          >
            Verify
          </Button>

          <View style={styles.resendRow}>
            {canResend ? (
              <TouchableOpacity onPress={handleResend}>
                <Text variant="bodyMedium" style={{ color: appColors.primary, fontWeight: '600' }}>
                  Send code again
                </Text>
              </TouchableOpacity>
            ) : (
              <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
                Send code again ({formatTime(countdown)})
              </Text>
            )}
          </View>
        </View>

        <View style={styles.footer}>
          <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
            Wrong email?{' '}
          </Text>
          <TouchableOpacity onPress={onBack}>
            <Text variant="bodyMedium" style={{ color: appColors.primary, fontWeight: '600' }}>
              Go back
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
  resendRow: {
    alignItems: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 40,
  },
});
