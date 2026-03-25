import { create } from 'zustand';

import { ensureMockServer } from '@/src/lib/mirage/server';
import { productsRepository } from '@/src/lib/repositories/products-repository';
import { storesRepository } from '@/src/lib/repositories/stores-repository';
import type { ProductInput, ProductWithStore, StoreInput, StoreSummary } from '@/src/types/entities';

type RetailState = {
  stores: StoreSummary[];
  products: ProductWithStore[];
  isBootstrapped: boolean;
  isLoading: boolean;
  error: string | null;
  initialize: () => Promise<void>;
  refresh: () => Promise<void>;
  createStore: (input: StoreInput) => Promise<boolean>;
  updateStore: (storeId: string, input: StoreInput) => Promise<boolean>;
  deleteStore: (storeId: string) => Promise<boolean>;
  createProduct: (input: ProductInput) => Promise<boolean>;
  updateProduct: (productId: string, input: Omit<ProductInput, 'storeId'>) => Promise<boolean>;
  deleteProduct: (productId: string) => Promise<boolean>;
};

async function loadSnapshot() {
  const [stores, products] = await Promise.all([storesRepository.list(), productsRepository.list()]);

  return { stores, products };
}

export const useRetailStore = create<RetailState>((set, get) => ({
  stores: [],
  products: [],
  isBootstrapped: false,
  isLoading: false,
  error: null,
  initialize: async () => {
    if (get().isBootstrapped) {
      return;
    }

    ensureMockServer();
    set({ isLoading: true, error: null });

    try {
      const snapshot = await loadSnapshot();
      set({
        ...snapshot,
        isBootstrapped: true,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Falha ao carregar dados.',
        isLoading: false,
      });
    }
  },
  refresh: async () => {
    set({ isLoading: true, error: null });

    try {
      const snapshot = await loadSnapshot();
      set({ ...snapshot, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Falha ao atualizar dados.',
        isLoading: false,
      });
    }
  },
  createStore: async (input) => {
    set({ isLoading: true, error: null });

    try {
      await storesRepository.create(input);
      const snapshot = await loadSnapshot();
      set({ ...snapshot, isLoading: false });
      return true;
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Falha ao criar loja.',
        isLoading: false,
      });
      return false;
    }
  },
  updateStore: async (storeId, input) => {
    set({ isLoading: true, error: null });

    try {
      await storesRepository.update(storeId, input);
      const snapshot = await loadSnapshot();
      set({ ...snapshot, isLoading: false });
      return true;
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Falha ao editar loja.',
        isLoading: false,
      });
      return false;
    }
  },
  deleteStore: async (storeId) => {
    set({ isLoading: true, error: null });

    try {
      await storesRepository.remove(storeId);
      const snapshot = await loadSnapshot();
      set({ ...snapshot, isLoading: false });
      return true;
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Falha ao excluir loja.',
        isLoading: false,
      });
      return false;
    }
  },
  createProduct: async (input) => {
    set({ isLoading: true, error: null });

    try {
      await productsRepository.create(input);
      const snapshot = await loadSnapshot();
      set({ ...snapshot, isLoading: false });
      return true;
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Falha ao criar produto.',
        isLoading: false,
      });
      return false;
    }
  },
  updateProduct: async (productId, input) => {
    set({ isLoading: true, error: null });

    try {
      await productsRepository.update(productId, input);
      const snapshot = await loadSnapshot();
      set({ ...snapshot, isLoading: false });
      return true;
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Falha ao editar produto.',
        isLoading: false,
      });
      return false;
    }
  },
  deleteProduct: async (productId) => {
    set({ isLoading: true, error: null });

    try {
      await productsRepository.remove(productId);
      const snapshot = await loadSnapshot();
      set({ ...snapshot, isLoading: false });
      return true;
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Falha ao excluir produto.',
        isLoading: false,
      });
      return false;
    }
  },
}));
