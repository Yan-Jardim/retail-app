import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

const TAB_BAR_LABEL_STYLE = {
  fontSize: 12,
  fontWeight: '700',
} as const;

const TAB_BAR_ITEM_STYLE = {
  paddingTop: 6,
} as const;

const TAB_BAR_STYLE = {
  borderTopColor: '#D7E1DB',
  borderTopWidth: 1,
  height: 68,
  paddingBottom: 8,
  paddingTop: 6,
} as const;

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const tabBarActiveTintColor = Colors[colorScheme ?? 'light'].tint;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor,
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarLabelStyle: TAB_BAR_LABEL_STYLE,
        tabBarItemStyle: TAB_BAR_ITEM_STYLE,
        tabBarStyle: TAB_BAR_STYLE,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Lojas',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="storefront-outline" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="inventory"
        options={{
          title: 'Estoque',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="cube-outline" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
