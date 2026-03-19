import {
  Box,
  Button,
  ButtonText,
  HStack,
  Spinner,
  Text,
  Toast,
  ToastDescription,
  ToastTitle,
  useToast,
  VStack,
} from '@gluestack-ui/themed';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';

import { ConfirmDeleteModal } from '@/src/components/confirm-delete-modal';
import { ScreenShell } from '@/src/components/screen-shell';
import { SearchInput } from '@/src/components/search-input';
import { StatCard } from '@/src/components/stat-card';
import { StoreCard } from '@/src/components/store-card';
import { StoreFormModal } from '@/src/components/store-form-modal';
import { useStoreMetrics } from '@/src/hooks/use-store-metrics';
import { useRetailStore } from '@/src/store/use-retail-store';
import type { StoreSummary } from '@/src/types/entities';

export default function StoresScreen() {
  const router = useRouter();
  const toast = useToast();
  const [search, setSearch] = useState('');
  const [editingStore, setEditingStore] = useState<StoreSummary | null>(null);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [storeToDelete, setStoreToDelete] = useState<StoreSummary | null>(null);

  const stores = useRetailStore((state) => state.stores);
  const products = useRetailStore((state) => state.products);
  const isLoading = useRetailStore((state) => state.isLoading);
  const error = useRetailStore((state) => state.error);
  const createStore = useRetailStore((state) => state.createStore);
  const updateStore = useRetailStore((state) => state.updateStore);
  const deleteStore = useRetailStore((state) => state.deleteStore);

  const metrics = useStoreMetrics(stores, products);

  const filteredStores = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return stores;
    }

    return stores.filter(
      (store) =>
        store.name.toLowerCase().includes(query) || store.address.toLowerCase().includes(query)
    );
  }, [search, stores]);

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

  function handleCreate() {
    setEditingStore(null);
    setIsFormModalOpen(true);
  }

  function handleEdit(store: StoreSummary) {
    setEditingStore(store);
    setIsFormModalOpen(true);
  }

  async function handleSubmit(input: { name: string; address: string }) {
    if (editingStore) {
      const success = await updateStore(editingStore.id, input);

      if (success) {
        showSuccessToast(
          'Loja atualizada',
          'As informacoes da filial foram salvas com sucesso.'
        );
      }

      return success;
    }

    const success = await createStore(input);

    if (success) {
      showSuccessToast('Loja criada', 'Nova filial cadastrada com sucesso.');
    }

    return success;
  }

  async function handleConfirmDelete() {
    if (!storeToDelete) {
      return;
    }

    const success = await deleteStore(storeToDelete.id);

    if (success) {
      setStoreToDelete(null);
      showSuccessToast('Loja removida', 'A filial e seus produtos foram excluidos com sucesso.');
    }
  }

  return (
    <>
      <ScreenShell
        title="Gestao de lojas"
        subtitle="Centralize filiais, acompanhe o volume de itens e acesse o estoque de cada unidade em poucos toques."
        action={
          <Button
            style={{
              alignSelf: 'flex-start',
              backgroundColor: '#E8F3EC',
              borderRadius: 16,
            }}
            onPress={handleCreate}>
            <ButtonText style={{ color: '#103B2A' }}>Adicionar loja</ButtonText>
          </Button>
        }>
        <HStack flexWrap="wrap" gap="$3">
          <StatCard label="Total de lojas" value={String(metrics.totalStores)} />
          <StatCard
            label="Produtos cadastrados"
            value={String(metrics.totalProducts)}
            tone="dark"
          />
          <StatCard label="Media por loja" value={metrics.averageProducts.toFixed(1)} />
        </HStack>

        <VStack space="md">
          <SearchInput
            placeholder="Buscar lojas ou endereco"
            value={search}
            onChangeText={setSearch}
          />
          {error ? <Text style={{ color: '#B42318' }}>{error}</Text> : null}
        </VStack>

        {isLoading && stores.length === 0 ? (
          <Box
            style={{
              alignItems: 'center',
              backgroundColor: '#FFFFFF',
              borderRadius: 24,
              padding: 32,
            }}>
            <Spinner size="large" color="#103B2A" />
            <Text style={{ color: '#607267', marginTop: 12 }}>Carregando lojas...</Text>
          </Box>
        ) : null}

        <VStack space="md">
          {filteredStores.length > 0 ? (
            filteredStores.map((store) => (
              <StoreCard
                key={store.id}
                store={store}
                onDelete={(selectedStore) => setStoreToDelete(selectedStore)}
                onEdit={handleEdit}
                onOpen={(selectedStore) =>
                  router.push({
                    pathname: '/stores/[storeId]',
                    params: { storeId: selectedStore.id },
                  })
                }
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
                Nenhuma loja encontrada
              </Text>
              <Text style={{ color: '#607267', lineHeight: 22, marginTop: 8 }}>
                Ajuste a busca ou cadastre uma nova filial para comecar o controle do estoque.
              </Text>
            </Box>
          )}
        </VStack>
      </ScreenShell>

      <StoreFormModal
        isOpen={isFormModalOpen}
        isSaving={isLoading}
        store={editingStore}
        onClose={() => setIsFormModalOpen(false)}
        onSubmit={handleSubmit}
      />
      <ConfirmDeleteModal
        confirmLabel="Excluir loja"
        description={
          storeToDelete
            ? `A loja "${storeToDelete.name}" e todos os produtos vinculados serao removidos.`
            : ''
        }
        isLoading={isLoading}
        isOpen={Boolean(storeToDelete)}
        title="Excluir loja"
        onClose={() => setStoreToDelete(null)}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}
