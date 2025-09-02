import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { Home, Target, CreditCard, User } from 'lucide-react-native';

import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import GoalsScreen from './screens/GoalsScreen';
import TransactionsScreen from './screens/TransactionsScreen';
import ProfileScreen from './screens/ProfileScreen';
import SettingsScreen from './screens/SettingsScreen';
import AchievementsScreen from './screens/AchievementsScreen';
import SubscriptionScreen from './screens/SubscriptionScreen';
import BankConnectionScreen from './screens/BankConnectionScreen';
import BankAccountScreen from './screens/BankAccountScreen';
import BankSetupScreen from './screens/BankSetupScreen';
import RegistrationScreen from './screens/RegistrationScreen';
import InitialSetupScreen from './screens/InitialSetupScreen';
import InitialSetupStep2Screen from './screens/InitialSetupStep2Screen';
import InitialSetupStep3Screen from './screens/InitialSetupStep3Screen';
import InitialSetupStep4Screen from './screens/InitialSetupStep4Screen';
import PersonalDataScreen from './screens/PersonalDataScreen';
import SecurityScreen from './screens/SecurityScreen';
import NotificationScreen from './screens/NotificationScreen';
import DataPrivacyScreen from './screens/DataPrivacyScreen';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();
const OnboardingStack = createNativeStackNavigator();

function Onboarding({ userName, onFinishSetup }) {
  return (
    <OnboardingStack.Navigator screenOptions={{ headerShown: false }}>
      <OnboardingStack.Screen name="InitialSetup">
        {props => <InitialSetupScreen {...props} userName={userName} />}
      </OnboardingStack.Screen>
      <OnboardingStack.Screen name="InitialSetupStep2" component={InitialSetupStep2Screen} />
      <OnboardingStack.Screen name="InitialSetupStep3" component={InitialSetupStep3Screen} />
      <OnboardingStack.Screen name="InitialSetupStep4">
        {props => <InitialSetupStep4Screen {...props} onFinishSetup={onFinishSetup} />}
      </OnboardingStack.Screen>
    </OnboardingStack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tabs.Navigator screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ tabBarIcon: ({ size, color }) => <Home size={size} color={color} /> }}
      />
      <Tabs.Screen
        name="Goals"
        component={GoalsScreen}
        options={{ tabBarIcon: ({ size, color }) => <Target size={size} color={color} /> }}
      />
      <Tabs.Screen
        name="Expenses"
        component={TransactionsScreen}
        options={{ tabBarIcon: ({ size, color }) => <CreditCard size={size} color={color} /> }}
      />
      <Tabs.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarIcon: ({ size, color }) => <User size={size} color={color} /> }}
      />
    </Tabs.Navigator>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [onboardingDone, setOnboardingDone] = useState(false);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isLoggedIn ? (
          <Stack.Group>
            <Stack.Screen name="Login">
              {props => <LoginScreen {...props} onLogin={() => setIsLoggedIn(true)} />}
            </Stack.Screen>
            <Stack.Screen name="Register">
              {props => <RegistrationScreen {...props} onLogin={(name) => {
                setIsLoggedIn(true);
                setUserName(name);
              }} />}
            </Stack.Screen>
          </Stack.Group>
        ) : !onboardingDone ? (
          <Stack.Group>
            <Stack.Screen name="Onboarding">
              {props => <Onboarding {...props} userName={userName} onFinishSetup={() => setOnboardingDone(true)} />}
            </Stack.Screen>
          </Stack.Group>
        ) : (
          <Stack.Group>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="Achievements" component={AchievementsScreen} />
            <Stack.Screen name="Subscription" component={SubscriptionScreen} />
            <Stack.Screen name="BankConnection" component={BankConnectionScreen} />
            <Stack.Screen name="BankAccount" component={BankAccountScreen} />
            <Stack.Screen name="BankSetup" component={BankSetupScreen} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
            <Stack.Screen name="PersonalData" component={PersonalDataScreen} />
            <Stack.Screen name="Security" component={SecurityScreen} />
            <Stack.Screen name="Notifications" component={NotificationScreen} />
            <Stack.Screen name="DataPrivacy" component={DataPrivacyScreen} />
          </Stack.Group>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});