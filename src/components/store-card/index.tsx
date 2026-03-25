import { Ionicons } from '@expo/vector-icons';
import { Box, Button, ButtonText, HStack, Heading, Text, VStack } from '@gluestack-ui/themed';

import type { StoreSummary } from '@/src/types/entities';

import { styles } from './styles';

type StoreCardProps = {
  store: StoreSummary;
  onEdit: (store: StoreSummary) => void;
  onDelete: (store: StoreSummary) => void;
  onOpen: (store: StoreSummary) => void;
};

export function StoreCard({ onDelete, onEdit, onOpen, store }: StoreCardProps) {
  return (
    <Box style={styles.container}>
      <VStack space="sm">
        <HStack alignItems="center" justifyContent="space-between">
          <VStack flex={1} space="xs">
            <Heading style={styles.title}>{store.name}</Heading>
            <Text style={styles.address}>{store.address}</Text>
          </VStack>
          <Box style={styles.badge}>
            <Text style={styles.badgeLabel}>PRODUTOS</Text>
            <Text style={styles.badgeValue}>{store.productCount}</Text>
          </Box>
        </HStack>
      </VStack>

      <HStack flexWrap="wrap" gap="$3">
        <Button style={styles.primaryButton} onPress={() => onOpen(store)}>
          <Ionicons
            name="layers-outline"
            size={16}
            color="#FFFFFF"
            style={styles.primaryButtonIcon}
          />
          <ButtonText>Gerenciar produtos</ButtonText>
        </Button>
        <Button variant="outline" style={styles.secondaryButton} onPress={() => onEdit(store)}>
          <ButtonText style={styles.secondaryButtonText}>Editar</ButtonText>
        </Button>
        <Button variant="outline" style={styles.dangerButton} onPress={() => onDelete(store)}>
          <ButtonText style={styles.dangerButtonText}>Excluir</ButtonText>
        </Button>
      </HStack>
    </Box>
  );
}
