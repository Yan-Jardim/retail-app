import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { config } from '@gluestack-ui/config';
import { GluestackUIProvider } from '@gluestack-ui/themed';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRetailBootstrap } from '@/src/hooks/use-retail-bootstrap';

export const unstable_settings = {
  anchor: '(tabs)',
};

const STACK_SCREEN_OPTIONS = {
  headerTintColor: '#103B2A',
  headerTitleStyle: {
    fontWeight: '700',
  },
} as const;

const TABS_SCREEN = { headerShown: false } as const;
const STORE_PRODUCTS_SCREEN = { title: 'Produtos da loja' } as const;
const MODAL_SCREEN = { presentation: 'modal', title: 'Modal' } as const;

export default function RootLayout() {
  const colorScheme = useColorScheme();

  useRetailBootstrap();

  return (
    <GluestackUIProvider config={config} colorMode={colorScheme ?? 'light'}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack screenOptions={STACK_SCREEN_OPTIONS}>
          <Stack.Screen name="(tabs)" options={TABS_SCREEN} />
          <Stack.Screen name="stores/[storeId]" options={STORE_PRODUCTS_SCREEN} />
          <Stack.Screen name="modal" options={MODAL_SCREEN} />
        </Stack>
        <StatusBar style="dark" />
      </ThemeProvider>
    </GluestackUIProvider>
  );
}
