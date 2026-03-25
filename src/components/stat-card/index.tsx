import { Ionicons } from '@expo/vector-icons';
import { Box, HStack, Text, VStack } from '@gluestack-ui/themed';

import { styles } from './styles';

type StatCardProps = {
  label: string;
  value: string;
  tone?: 'light' | 'dark';
  icon?: keyof typeof Ionicons.glyphMap;
};

export function StatCard({ icon, label, tone = 'light', value }: StatCardProps) {
  const dark = tone === 'dark';

  return (
    <Box flex={1} style={dark ? styles.darkContainer : styles.lightContainer}>
      <VStack space="xs">
        <HStack alignItems="center" gap="$2">
          {icon ? (
            <Ionicons
              name={icon}
              size={15}
              color={dark ? '#A4D1BB' : '#476557'}
              style={styles.icon}
            />
          ) : null}
          <Text style={dark ? styles.darkLabel : styles.lightLabel}>{label}</Text>
        </HStack>
        <Text style={dark ? styles.darkValue : styles.lightValue}>{value}</Text>
      </VStack>
    </Box>
  );
}
