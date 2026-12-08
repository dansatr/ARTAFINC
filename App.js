import './global.css';

import { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  View,
} from 'react-native';

import { StatusBar } from 'expo-status-bar';

import {
  DefaultTheme,
  NavigationContainer,
} from '@react-navigation/native';

import {
  createNativeStackNavigator,
} from '@react-navigation/native-stack';

import { SafeAreaProvider } from 'react-native-safe-area-context';

import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HomeScreen from './src/screens/HomeScreen';
import DetailScreen from './src/screens/DetailScreen';
import BudgetScreen from './src/screens/BudgetScreen';

import { supabase } from './src/services/supabase';

const Stack = createNativeStackNavigator();

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#F6F1E9',
    primary: '#1F4D3F',
  },
};

const screenOptions = {
  headerStyle: {
    backgroundColor: '#F6F1E9',
  },
  headerTintColor: '#1F4D3F',
  headerTitleStyle: {
    color: '#2B2521',
  },
  headerShadowVisible: false,
  headerBackButtonDisplayMode: 'minimal',
};

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  let mounted = true;

  async function initializeAuth() {
    try {
      const { data, error } = await supabase.auth.getSession();

      if (error) throw error;

      if (mounted) {
        setSession(data.session);
      }
    } catch (error) {
      console.error('Supabase initialization error:', error);
    } finally {
      if (mounted) {
        setLoading(false);
      }
    }
  }

  initializeAuth();

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    if (mounted) {
      setSession(session);
      setLoading(false);
    }
  });

  return () => {
    mounted = false;
    subscription.unsubscribe();
  };
}, []);


  if (loading) {
    return (
      <SafeAreaProvider>
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#F6F1E9',
          }}
        >
          <ActivityIndicator
            size="large"
            color="#1F4D3F"
          />
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />

      <NavigationContainer theme={theme}>
        <Stack.Navigator
          key={session ? 'authenticated' : 'unauthenticated'}
          screenOptions={screenOptions}
        >
          {session ? (
            <>
              <Stack.Screen
                name="Home"
                component={HomeScreen}
                options={{ headerShown: false }}
              />

              <Stack.Screen
                name="Detail"
                component={DetailScreen}
                options={{ title: 'Detail transaksi' }}
              />

              <Stack.Screen
                name="Budget"
                component={BudgetScreen}
                options={{ title: 'Anggaran' }}
              />
            </>
          ) : (
            <>
              <Stack.Screen
                name="Login"
                component={LoginScreen}
                options={{ headerShown: false }}
              />

              <Stack.Screen
                name="Register"
                component={RegisterScreen}
                options={{ headerShown: false }}
              />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}