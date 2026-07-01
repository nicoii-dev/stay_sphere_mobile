import React from 'react';
import { View, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Text, TextInput, Button, HelperText, Divider } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTheme as useAppTheme } from '../../theme';
import { useAuth, DEMO_EMAIL, DEMO_PASSWORD } from '../../hooks';
import { useAuthContext } from '../../context/AuthContext';

const loginSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Invalid email address'),
  password: z.string().min(1, 'Password is required').min(6, 'Password must be at least 6 characters'),
});

type LoginFormData = z.infer<typeof loginSchema>;

interface LoginScreenProps {
  onNavigateRegister: () => void;
  onNavigateForgotPassword?: () => void;
  onSuccess: () => void;
}

export default function LoginScreen({ onNavigateRegister, onNavigateForgotPassword, onSuccess }: LoginScreenProps) {
  const { colors: appColors } = useAppTheme();
  const insets = useSafeAreaInsets();
  const { login } = useAuth();
  const { loginSuccess } = useAuthContext();

  const {
    control,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const [secureText, setSecureText] = React.useState(true);

  const onSubmit = async (data: LoginFormData) => {
    const result = await login({ email: data.email, password: data.password });
    if (result) {
      if (result.user) {
        await loginSuccess(result.user);
      }
      onSuccess();
    } else {
      setError('root', { message: 'Invalid email or password' });
    }
  };

  const handleQuickLogin = async () => {
    setValue('email', DEMO_EMAIL);
    setValue('password', DEMO_PASSWORD);
    const result = await login({ email: DEMO_EMAIL, password: DEMO_PASSWORD });
    if (result?.user) {
      await loginSuccess(result.user);
      onSuccess();
    }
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
          <Text variant="headlineMedium" style={[styles.welcome, { color: appColors.text }]}>
            Welcome Back
          </Text>
          <Text variant="bodyLarge" style={{ color: appColors.textSecondary }}>
            Sign in to continue
          </Text>
        </View>

        <View style={styles.form}>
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

          {errors.root && (
            <HelperText type="error" visible style={styles.helperText}>
              {errors.root.message}
            </HelperText>
          )}

          <TouchableOpacity style={styles.forgotPassword} onPress={onNavigateForgotPassword}>
            <Text variant="bodyMedium" style={{ color: appColors.primary }}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          <Button
            mode="contained"
            onPress={handleSubmit(onSubmit)}
            loading={isSubmitting}
            disabled={isSubmitting}
            style={[styles.button, { backgroundColor: appColors.primary }]}
            labelStyle={{ color: appColors.textOnPrimary, fontSize: 16 }}
            contentStyle={styles.buttonContent}
          >
            Sign In
          </Button>
        </View>

        <View style={styles.demoSection}>
          <Divider style={[styles.divider, { backgroundColor: appColors.border }]} />
          <Text variant="labelLarge" style={[styles.demoTitle, { color: appColors.textSecondary }]}>
            Quick Login
          </Text>
          <View style={[styles.demoCard, { backgroundColor: appColors.card }]}>
            <Text variant="bodySmall" style={{ color: appColors.textSecondary, marginBottom: 8 }}>
              Use the demo account to explore the app:
            </Text>
            <Text variant="bodyMedium" style={{ color: appColors.text }}>
              Email: <Text style={{ fontWeight: '600' }}>{DEMO_EMAIL}</Text>
            </Text>
            <Text variant="bodyMedium" style={{ color: appColors.text }}>
              Password: <Text style={{ fontWeight: '600' }}>{DEMO_PASSWORD}</Text>
            </Text>
            <Button
              mode="outlined"
              onPress={handleQuickLogin}
              style={[styles.demoButton, { borderColor: appColors.primary }]}
              textColor={appColors.primary}
              icon="account-clock"
            >
              Login as Demo User
            </Button>
          </View>
        </View>

        <View style={styles.footer}>
          <Text variant="bodyMedium" style={{ color: appColors.textSecondary }}>
            Don't have an account?{' '}
          </Text>
          <TouchableOpacity onPress={onNavigateRegister}>
            <Text variant="bodyMedium" style={{ color: appColors.primary, fontWeight: '600' }}>
              Sign Up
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
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  button: {
    borderRadius: 12,
  },
  buttonContent: {
    paddingVertical: 6,
  },
  demoSection: {
    marginTop: 32,
  },
  divider: {
    marginBottom: 20,
  },
  demoTitle: {
    textAlign: 'center',
    marginBottom: 12,
  },
  demoCard: {
    borderRadius: 12,
    padding: 16,
  },
  demoButton: {
    marginTop: 12,
    borderRadius: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 40,
  },
});
