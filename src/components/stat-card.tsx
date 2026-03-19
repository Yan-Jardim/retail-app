import { Ionicons } from '@expo/vector-icons';
import { Box, HStack, Text, VStack } from '@gluestack-ui/themed';

type StatCardProps = {
  label: string;
  value: string;
  tone?: 'light' | 'dark';
  icon?: keyof typeof Ionicons.glyphMap;
};

export function StatCard({ icon, label, tone = 'light', value }: StatCardProps) {
  const dark = tone === 'dark';

  return (
    <Box
      flex={1}
      style={{
        backgroundColor: dark ? '#173F31' : '#FFFFFF',
        borderRadius: 20,
        borderWidth: dark ? 0 : 1,
        borderColor: '#DCE6DF',
        minWidth: 150,
        padding: 18,
      }}>
      <VStack space="xs">
        <HStack alignItems="center" gap="$2">
          {icon ? (
            <Ionicons
              name={icon}
              size={15}
              color={dark ? '#A4D1BB' : '#476557'}
              style={{ marginRight: 6 }}
            />
          ) : null}
          <Text style={{ color: dark ? '#B8DDC9' : '#476557', fontSize: 12, fontWeight: '700' }}>
            {label}
          </Text>
        </HStack>
        <Text style={{ color: dark ? '#FFFFFF' : '#163126', fontSize: 26, fontWeight: '700' }}>
          {value}
        </Text>
      </VStack>
    </Box>
  );
}
