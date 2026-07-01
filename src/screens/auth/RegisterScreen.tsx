import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Text, TextInput, Button, HelperText } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTheme as useAppTheme } from '../../theme';
import { useAuth } from '../../hooks';
import { useAuthContext } from '../../context/AuthContext';

const registerSchema = z.object({
  name: z.string().min(1, 'Full name is required').min(2, 'Name must be at least 2 characters'),
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(1, 'Password is required').min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

type RegisterFormData = z.infer<typeof registerSchema>;

interface RegisterScreenProps {
  onNavigateLogin: () => void;
  onSuccess: () => void;
}

export default function RegisterScreen({ onNavigateLogin, onSuccess }: RegisterScreenProps) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { register } = useAuth();
  const { loginSuccess } = useAuthContext();

  const {
    control,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '' },
  });

  const [secureText, setSecureText] = useState(true);

  const onSubmit = async (data: RegisterFormData) => {
    const result = await register({
      name: data.name,
      email: data.email,
      password: data.password,
    });
    if (result) {
      if (result.user) {
        await loginSuccess(result.user);
      }
      onSuccess();
    } else {
      setError('root', { message: 'Registration failed. Please try again.' });
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: appColors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 40 }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text variant="displaySmall" style={[styles.brand, { color: appColors.primary }]}>
            StaySphere
          </Text>
          <Text variant="headlineMedium" style={[styles.welcome, { color: appColors.text }]}>
            Create Account
          </Text>
          <Text variant="bodyLarge" style={{ color: appColors.textSecondary }}>
            Join us and start exploring
          </Text>
        </View>

        <View style={styles.form}>
          <Controller
            control={control}
            name="name"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                label="Full Name"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                mode="outlined"
                error={!!errors.name}
                style={styles.input}
                outlineStyle={{ borderRadius: 12, borderColor: appColors.border }}
                activeOutlineColor={appColors.primary}
              />
            )}
          />
          {errors.name && (
            <HelperText type="error" visible style={styles.helperText}>
              {errors.name.message}
            </HelperText>
          )}

          <Controller
            control={control}
            name="email"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                label="Email"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                mode="outlined"
                keyboardType="email-address"
                autoCapitalize="none"
                error={!!errors.email}
                style={styles.input}
                outlineStyle={{ borderRadius: 12, borderColor: appColors.border }}
                activeOutlineColor={appColors.primary}
              />
            )}
          />
          {errors.email && (
            <HelperText type="error" visible style={styles.helperText}>
              {errors.email.message}
            </HelperText>
          )}

          <Controller
            control={control}
            name="password"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                label="Password"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                mode="outlined"
                secureTextEntry={secureText}
                error={!!errors.password}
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
            )}
          />
          {errors.password && (
            <HelperText type="error" visible style={styles.helperText}>
              {errors.password.message}
            </HelperText>
          )}

          <Controller
            control={control}
            name="confirmPassword"
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                label="Confirm Password"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                mode="outlined"
                secureTextEntry={secureText}
                error={!!errors.confirmPassword}
                style={styles.input}
                outlineStyle={{ borderRadius: 12, borderColor: appColors.border }}
                activeOutlineColor={appColors.primary}
              />
            )}
          />
          {errors.confirmPassword && (
            <HelperText type="error" visible style={styles.helperText}>
              {errors.confirmPassword.message}
            </HelperText>
          )}

          {errors.root && (
            <HelperText type="error" visible style={styles.helperText}>
              {errors.root.message}
            </HelperText>
          )}

          <Button
            mode="contained"
            onPress={handleSubmit(onSubmit)}
            loading={isSubmitting}
            disabled={isSubmitting}
            style={[styles.button, { backgroundColor: appColors.primary }]}
            labelStyle={{ color: appColors.textOnPrimary, fontSize: 16 }}
            contentStyle={styles.buttonContent}
          >
            Create Account
          </Button>
        </View>

        <View style={styles.footer}>
          <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
            Already have an account?{' '}
          </Text>
          <TouchableOpacity onPress={onNavigateLogin}>
            <Text variant="bodyMedium" style={{ color: appColors.primary, fontWeight: '600' }}>
              Sign In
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
    marginBottom: 32,
  },
  brand: {
    fontWeight: '800',
    marginBottom: 8,
  },
  welcome: {
    fontWeight: '700',
    marginBottom: 8,
  },
  form: {
    gap: 4,
  },
  input: {
    marginBottom: 4,
    backgroundColor: 'transparent',
  },
  helperText: {
    marginBottom: 8,
  },
  button: {
    marginTop: 8,
    borderRadius: 12,
  },
  buttonContent: {
    paddingVertical: 6,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 32,
  },
});
