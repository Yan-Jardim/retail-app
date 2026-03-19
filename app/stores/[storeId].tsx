import { useMemo, useState } from 'react';
import { useLocalSearchParams } from 'expo-router';
import {
  Box,
  Button,
  ButtonText,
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
import { ProductFormModal } from '@/src/components/product-form-modal';
import { ScreenShell } from '@/src/components/screen-shell';
import { SearchInput } from '@/src/components/search-input';
import { StatCard } from '@/src/components/stat-card';
import { useRetailStore } from '@/src/store/use-retail-store';
import type { ProductInput, ProductWithStore } from '@/src/types/entities';

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export default function StoreProductsScreen() {
  const { storeId } = useLocalSearchParams<{ storeId: string }>();
  const toast = useToast();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [editingProduct, setEditingProduct] = useState<ProductWithStore | null>(null);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<ProductWithStore | null>(null);

  const stores = useRetailStore((state) => state.stores);
  const products = useRetailStore((state) => state.products);
  const isLoading = useRetailStore((state) => state.isLoading);
  const createProduct = useRetailStore((state) => state.createProduct);
  const updateProduct = useRetailStore((state) => state.updateProduct);
  const deleteProduct = useRetailStore((state) => state.deleteProduct);

  const store = stores.find((item) => item.id === storeId);
  const storeProducts = products.filter((product) => product.storeId === storeId);
  const categories = ['Todas', ...new Set(storeProducts.map((product) => product.category))];

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return storeProducts.filter((product) => {
      const matchesCategory =
        selectedCategory === 'Todas' || product.category === selectedCategory;
      const matchesSearch =
        query.length === 0 || `${product.name} ${product.category}`.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory, storeProducts]);

  const stockValue = storeProducts.reduce((total, product) => total + product.price, 0);

  function showSuccessToast(title: string, description: string) {
    toast.show({
      containerStyle: {
        marginBottom: 96,
      },
      placement: 'bottom',
      render: ({ id }) => (
        <Toast nativeID={id} action="success" variant="accent">
          <VStack space="xs">
            <ToastTitle>{title}</ToastTitle>
            <ToastDescription>{description}</ToastDescription>
          </VStack>
        </Toast>
      ),
    });
  }

  async function handleSubmit(input: ProductInput | Omit<ProductInput, 'storeId'>) {
    if (editingProduct) {
      const success = await updateProduct(editingProduct.id, input as Omit<ProductInput, 'storeId'>);

      if (success) {
        showSuccessToast('Produto atualizado', 'O item foi salvo com sucesso no estoque da loja.');
      }

      return success;
    }

    const success = await createProduct(input as ProductInput);

    if (success) {
      showSuccessToast('Produto cadastrado', 'O novo item foi adicionado a loja com sucesso.');
    }

    return success;
  }

  async function handleConfirmDelete() {
    if (!productToDelete) {
      return;
    }

    const success = await deleteProduct(productToDelete.id);

    if (success) {
      setProductToDelete(null);
      showSuccessToast('Produto removido', 'O item foi excluido do estoque da loja.');
    }
  }

  if (!store) {
    return (
      <ScreenShell
        title="Loja nao encontrada"
        subtitle="A filial selecionada nao esta mais disponivel na base atual.">
        <Box
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 24,
            borderWidth: 1,
            borderColor: '#DCE6DF',
            padding: 24,
          }}>
          <Text style={{ color: '#607267', lineHeight: 22 }}>
            Volte para a aba de lojas e selecione outra unidade para continuar.
          </Text>
        </Box>
      </ScreenShell>
    );
  }

  return (
    <>
      <ScreenShell
        title={store.name}
        subtitle={store.address}
        action={
          <Button
            style={{ alignSelf: 'flex-start', backgroundColor: '#E8F3EC', borderRadius: 16 }}
            onPress={() => {
              setEditingProduct(null);
              setIsFormModalOpen(true);
            }}>
            <ButtonText style={{ color: '#103B2A' }}>Adicionar produto</ButtonText>
          </Button>
        }>
        <HStack flexWrap="wrap" gap="$3">
          <StatCard label="Itens cadastrados" value={String(storeProducts.length)} />
          <StatCard label="Valor do mix" value={formatCurrency(stockValue)} tone="dark" />
        </HStack>

        <VStack space="md">
          <SearchInput
            placeholder="Buscar produtos ou categoria"
            value={search}
            onChangeText={setSearch}
          />
          <HStack flexWrap="wrap" gap="$2">
            {categories.map((category) => {
              const isActive = category === selectedCategory;

              return (
                <Button
                  key={category}
                  variant={isActive ? 'solid' : 'outline'}
                  style={{
                    backgroundColor: isActive ? '#103B2A' : '#FFFFFF',
                    borderColor: '#8CB89F',
                    borderRadius: 999,
                  }}
                  onPress={() => setSelectedCategory(category)}>
                  <ButtonText style={{ color: isActive ? '#FFFFFF' : '#103B2A' }}>
                    {category}
                  </ButtonText>
                </Button>
              );
            })}
          </HStack>
        </VStack>

        <VStack space="md">
          <Heading style={{ color: '#163126' }}>Produtos da loja</Heading>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                priceLabel={formatCurrency(product.price)}
                onDelete={(selectedProduct) => setProductToDelete(selectedProduct)}
                onEdit={(selectedProduct) => {
                  setEditingProduct(selectedProduct);
                  setIsFormModalOpen(true);
                }}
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
                Cadastre um item novo ou ajuste os filtros para localizar outro produto.
              </Text>
            </Box>
          )}
        </VStack>
      </ScreenShell>

      <ProductFormModal
        isOpen={isFormModalOpen}
        isSaving={isLoading}
        storeId={store.id}
        product={editingProduct}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleSubmit}
      />
      <ConfirmDeleteModal
        confirmLabel="Excluir produto"
        description={
          productToDelete
            ? `Deseja remover "${productToDelete.name}" deste estoque?`
            : ''
        }
        isLoading={isLoading}
        isOpen={Boolean(productToDelete)}
        title="Excluir produto"
        onClose={() => setProductToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}
