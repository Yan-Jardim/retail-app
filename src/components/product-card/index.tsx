import { Box, Button, ButtonText, HStack, Heading, Text, VStack } from '@gluestack-ui/themed';

import type { ProductWithStore } from '@/src/types/entities';

import { styles } from './styles';

type ProductCardProps = {
  product: ProductWithStore;
  showStore?: boolean;
  onEdit?: (product: ProductWithStore) => void;
  onDelete: (product: ProductWithStore) => void;
  priceLabel: string;
};

export function ProductCard({
  onDelete,
  onEdit,
  priceLabel,
  product,
  showStore = false,
}: ProductCardProps) {
  return (
    <Box flex={1} style={styles.container}>
      <VStack space="sm">
        <HStack alignItems="flex-start" justifyContent="space-between">
          <VStack flex={1} space="xs">
            <Heading style={styles.title}>{product.name}</Heading>
            <Text style={styles.category}>{product.category}</Text>
            {showStore ? <Text style={styles.store}>Loja: {product.storeName}</Text> : null}
          </VStack>
          <Box style={styles.priceBadge}>
            <Text style={styles.priceText}>{priceLabel}</Text>
          </Box>
        </HStack>
      </VStack>

      <HStack gap="$3">
        {onEdit ? (
          <Button variant="outline" style={styles.secondaryButton} onPress={() => onEdit(product)}>
            <ButtonText style={styles.secondaryButtonText}>Editar</ButtonText>
          </Button>
        ) : null}
        <Button variant="outline" style={styles.dangerButton} onPress={() => onDelete(product)}>
          <ButtonText style={styles.dangerButtonText}>Excluir</ButtonText>
        </Button>
      </HStack>
    </Box>
  );
}
