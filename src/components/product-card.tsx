import { Box, Button, ButtonText, HStack, Heading, Text, VStack } from '@gluestack-ui/themed';

import type { ProductWithStore } from '@/src/types/entities';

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
    <Box
      flex={1}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 22,
        borderWidth: 1,
        borderColor: '#DCE6DF',
        gap: 18,
        minWidth: 220,
        padding: 20,
      }}>
      <VStack space="sm">
        <HStack alignItems="flex-start" justifyContent="space-between">
          <VStack flex={1} space="xs">
            <Heading style={{ color: '#183227', fontSize: 18 }}>{product.name}</Heading>
            <Text style={{ color: '#4E655A', fontSize: 14, fontWeight: '600' }}>{product.category}</Text>
            {showStore ? (
              <Text style={{ color: '#5D7268', fontSize: 13 }}>Loja: {product.storeName}</Text>
            ) : null}
          </VStack>
          <Box
            style={{
              backgroundColor: '#F5EFE3',
              borderRadius: 14,
              paddingHorizontal: 10,
              paddingVertical: 8,
            }}>
            <Text style={{ color: '#6D4F19', fontSize: 13, fontWeight: '800' }}>{priceLabel}</Text>
          </Box>
        </HStack>
      </VStack>

      <HStack gap="$3">
        {onEdit ? (
          <Button
            variant="outline"
            style={{ borderRadius: 14, borderColor: '#A8C7B6', backgroundColor: '#F8FCF9' }}
            onPress={() => onEdit(product)}>
            <ButtonText style={{ color: '#103B2A' }}>Editar</ButtonText>
          </Button>
        ) : null}
        <Button
          variant="outline"
          style={{ borderRadius: 14, borderColor: '#EBC8C8', backgroundColor: '#FFF9F9' }}
          onPress={() => onDelete(product)}>
          <ButtonText style={{ color: '#A33A3A' }}>Excluir</ButtonText>
        </Button>
      </HStack>
    </Box>
  );
}
