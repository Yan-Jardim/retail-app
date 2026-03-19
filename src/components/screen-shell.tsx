import type { PropsWithChildren, ReactNode } from 'react';

import { Box, Heading, ScrollView, Text, VStack } from '@gluestack-ui/themed';
import { SafeAreaView } from 'react-native-safe-area-context';

type ScreenShellProps = PropsWithChildren<{
  title: string;
  subtitle: string;
  action?: ReactNode;
}>;

export function ScreenShell({ action, children, subtitle, title }: ScreenShellProps) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F4F7F5' }} edges={['top']}>
      <Box flex={1} bg="#F4F7F5">
        <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
          <VStack space="xl" px="$5" pt="$4">
            <Box
              style={{
                backgroundColor: '#103B2A',
                borderRadius: 28,
                padding: 26,
                gap: 18,
              }}>
              <VStack space="sm">
                <Text style={{ color: '#9AD2B6', fontSize: 13, fontWeight: '700', letterSpacing: 1 }}>
                  RETAIL OPS
                </Text>
                <Heading style={{ color: '#FFFFFF', fontSize: 30, lineHeight: 36 }}>{title}</Heading>
                <Text style={{ color: '#DCEDE4', fontSize: 15, lineHeight: 22 }}>{subtitle}</Text>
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
