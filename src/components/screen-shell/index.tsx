import type { PropsWithChildren, ReactNode } from 'react';

import { Box, Heading, ScrollView, Text, VStack } from '@gluestack-ui/themed';
import { SafeAreaView } from 'react-native-safe-area-context';

import { styles } from './styles';

type ScreenShellProps = PropsWithChildren<{
  title: string;
  subtitle: string;
  action?: ReactNode;
}>;

export function ScreenShell({ action, children, subtitle, title }: ScreenShellProps) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <Box flex={1} bg="#F4F7F5">
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <VStack space="xl" px="$5" pt="$4">
            <Box style={styles.heroCard}>
              <VStack space="sm">
                <Text style={styles.eyebrow}>RETAIL OPS</Text>
                <Heading style={styles.title}>{title}</Heading>
                <Text style={styles.subtitle}>{subtitle}</Text>
              </VStack>
              {action}
            </Box>
            {children}
          </VStack>
        </ScrollView>
      </Box>
    </SafeAreaView>
  );
}
