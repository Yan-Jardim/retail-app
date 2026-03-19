import { Ionicons } from '@expo/vector-icons';
import { Box, Button, ButtonText, HStack, Heading, Text, VStack } from '@gluestack-ui/themed';

import type { StoreSummary } from '@/src/types/entities';

type StoreCardProps = {
  store: StoreSummary;
  onEdit: (store: StoreSummary) => void;
  onDelete: (store: StoreSummary) => void;
  onOpen: (store: StoreSummary) => void;
};

export function StoreCard({ onDelete, onEdit, onOpen, store }: StoreCardProps) {
  return (
    <Box
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#DCE6DF',
        gap: 20,
        padding: 22,
      }}>
      <VStack space="sm">
        <HStack alignItems="center" justifyContent="space-between">
          <VStack flex={1} space="xs">
            <Heading style={{ color: '#173126', fontSize: 20 }}>{store.name}</Heading>
            <Text style={{ color: '#4F665A', fontSize: 14, lineHeight: 21 }}>{store.address}</Text>
          </VStack>
          <Box
            style={{
              alignItems: 'center',
              backgroundColor: '#E8F3EC',
              borderRadius: 16,
              minWidth: 84,
              paddingHorizontal: 12,
              paddingVertical: 10,
            }}>
            <Text style={{ color: '#18553D', fontSize: 12, fontWeight: '800' }}>PRODUTOS</Text>
            <Text style={{ color: '#103B2A', fontSize: 24, fontWeight: '800' }}>
              {store.productCount}
            </Text>
          </Box>
        </HStack>
      </VStack>

      <HStack flexWrap="wrap" gap="$3">
        <Button
          style={{ backgroundColor: '#103B2A', borderRadius: 14, paddingHorizontal: 2 }}
          onPress={() => onOpen(store)}>
          <Ionicons name="layers-outline" size={16} color="#FFFFFF" style={{ marginRight: 6 }} />
          <ButtonText>Gerenciar produtos</ButtonText>
        </Button>
        <Button
          variant="outline"
          style={{ borderRadius: 14, borderColor: '#A8C7B6', backgroundColor: '#F8FCF9' }}
          onPress={() => onEdit(store)}>
          <ButtonText style={{ color: '#103B2A' }}>Editar</ButtonText>
        </Button>
        <Button
          variant="outline"
          style={{ borderRadius: 14, borderColor: '#EBC8C8', backgroundColor: '#FFF9F9' }}
          onPress={() => onDelete(store)}>
          <ButtonText style={{ color: '#A33A3A' }}>Excluir</ButtonText>
        </Button>
      </HStack>
    </Box>
  );
}
