import React, { useState } from 'react';
import OnboardingScreen from '../screens/auth/OnboardingScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';
import VerifyEmailScreen from '../screens/auth/VerifyEmailScreen';
import ResetPasswordScreen from '../screens/auth/ResetPasswordScreen';
import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_KEY = '@stay_sphere_onboarding_complete';

type AuthFlow = 'onboarding' | 'login' | 'register' | 'forgotPassword' | 'verifyEmail' | 'resetPassword';

export default function AuthNavigator() {
  const [flow, setFlow] = useState<AuthFlow>('onboarding');

  const handleOnboardingComplete = async () => {
    await AsyncStorage.setItem(ONBOARDING_KEY, 'true');
    setFlow('login');
  };

  const handleAuthSuccess = () => {};

  switch (flow) {
    case 'onboarding':
      return <OnboardingScreen onComplete={handleOnboardingComplete} />;
    case 'login':
      return (
        <LoginScreen
          onNavigateRegister={() => setFlow('register')}
          onNavigateForgotPassword={() => setFlow('forgotPassword')}
          onSuccess={handleAuthSuccess}
        />
      );
    case 'register':
      return (
        <RegisterScreen
          onNavigateLogin={() => setFlow('login')}
          onSuccess={handleAuthSuccess}
        />
      );
    case 'forgotPassword':
      return (
        <ForgotPasswordScreen
          onBack={() => setFlow('login')}
          onSendCode={() => setFlow('verifyEmail')}
        />
      );
    case 'verifyEmail':
      return (
        <VerifyEmailScreen
          email="example@gmail.com"
          onVerify={() => setFlow('resetPassword')}
          onBack={() => setFlow('forgotPassword')}
        />
      );
    case 'resetPassword':
      return (
        <ResetPasswordScreen
          onSuccess={() => setFlow('login')}
          onBack={() => setFlow('verifyEmail')}
        />
      );
    default:
      return null;
  }
}
