import {
  createStoreRecord,
  deleteStoreRecord,
  listStores,
  updateStoreRecord,
} from '@/src/lib/mirage/server';
import type { StoreInput } from '@/src/types/entities';

export const storesRepository = {
  list: listStores,
  create: (input: StoreInput) => createStoreRecord(input),
  update: (storeId: string, input: StoreInput) => updateStoreRecord(storeId, input),
  remove: (storeId: string) => deleteStoreRecord(storeId),
};
