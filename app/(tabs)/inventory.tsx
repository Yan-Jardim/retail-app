import { useMemo, useState } from 'react';
import {
  Box,
  HStack,
  Heading,
  Text,
  Toast,
  ToastDescription,
  ToastTitle,
  useToast,
  VStack,
} from '@gluestack-ui/themed';

import { ConfirmDeleteModal } from '@/src/components/confirm-delete-modal';
import { ProductCard } from '@/src/components/product-card';
import { ScreenShell } from '@/src/components/screen-shell';
import { SearchInput } from '@/src/components/search-input';
import { StatCard } from '@/src/components/stat-card';
import { useStoreMetrics } from '@/src/hooks/use-store-metrics';
import { useRetailStore } from '@/src/store/use-retail-store';
import type { ProductWithStore } from '@/src/types/entities';

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export default function InventoryScreen() {
  const toast = useToast();
  const [search, setSearch] = useState('');
  const [productToDelete, setProductToDelete] = useState<ProductWithStore | null>(null);

  const stores = useRetailStore((state) => state.stores);
  const products = useRetailStore((state) => state.products);
  const deleteProduct = useRetailStore((state) => state.deleteProduct);
  const isLoading = useRetailStore((state) => state.isLoading);
  const metrics = useStoreMetrics(stores, products);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return products;
    }

    return products.filter((product) =>
      `${product.name} ${product.category} ${product.storeName}`.toLowerCase().includes(query)
    );
  }, [products, search]);

  const highestPrice = useMemo(() => {
    if (products.length === 0) {
      return 0;
    }

    return Math.max(...products.map((product) => product.price));
  }, [products]);

  function showSuccessToast() {
    toast.show({
      containerStyle: {
        marginBottom: 96,
      },
      placement: 'bottom',
      render: ({ id }) => (
        <Toast nativeID={id} action="success" variant="accent">
          <VStack space="xs">
            <ToastTitle>Produto removido</ToastTitle>
            <ToastDescription>O item foi excluido do estoque com sucesso.</ToastDescription>
          </VStack>
        </Toast>
      ),
    });
  }

  async function handleConfirmDelete() {
    if (!productToDelete) {
      return;
    }

    const success = await deleteProduct(productToDelete.id);

    if (success) {
      setProductToDelete(null);
      showSuccessToast();
    }
  }

  return (
    <>
      <ScreenShell
        title="Panorama de estoque"
        subtitle="Use esta visao para localizar produtos por loja, categoria e faixa de valor com mais rapidez.">
        <HStack flexWrap="wrap" gap="$3">
          <StatCard label="Categorias ativas" value={String(metrics.categoryCount)} />
          <StatCard label="Maior preco" value={formatCurrency(highestPrice)} tone="dark" />
        </HStack>

        <SearchInput
          placeholder="Buscar por produto, categoria ou loja"
          value={search}
          onChangeText={setSearch}
        />

        <VStack space="md">
          <Heading style={{ color: '#163126' }}>Todos os produtos</Heading>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                priceLabel={formatCurrency(product.price)}
                showStore
                onDelete={(selectedProduct) => setProductToDelete(selectedProduct)}
              />
            ))
          ) : (
            <Box
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                borderWidth: 1,
                borderColor: '#DCE6DF',
                padding: 24,
              }}>
              <Text style={{ color: '#173126', fontSize: 18, fontWeight: '700' }}>
                Nenhum produto encontrado
              </Text>
              <Text style={{ color: '#607267', lineHeight: 22, marginTop: 8 }}>
                Refine a busca para localizar um item no estoque consolidado.
              </Text>
            </Box>
          )}
        </VStack>
      </ScreenShell>

      <ConfirmDeleteModal
        confirmLabel="Excluir produto"
        description={productToDelete ? `Deseja remover "${productToDelete.name}"?` : ''}
        isLoading={isLoading}
        isOpen={Boolean(productToDelete)}
        title="Excluir produto"
        onClose={() => setProductToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}
