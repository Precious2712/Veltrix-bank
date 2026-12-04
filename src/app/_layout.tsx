
import { AuthProvider } from '@/useContext/useContext';
import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
} from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <AuthProvider>
      <ThemeProvider
        value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}
      >
        <AnimatedSplashOverlay />

        <Stack>
          <Stack.Screen
            name='index'
            options={{
              headerShown: false
            }}
          />

          <Stack.Screen
            name='home-screen'
            options={{
              headerShown: false
            }}
          />

          <Stack.Screen
            name='(auth)'
            options={{
              headerShown: false
            }}
          />

          <Stack.Screen
            name='(provider)'
            options={{
              headerShown: false
            }}
          />

          <Stack.Screen
            name='confirm-purchase'
            options={{
              headerShown: false
            }}
          />

          <Stack.Screen
            name='(setting)'
            options={{
              headerShown: false
            }}
          />

          <Stack.Screen
            name='(admin)'
            options={{
              headerShown: false
            }}
          />

        </Stack>

      </ThemeProvider>
    </AuthProvider>
  );
}
