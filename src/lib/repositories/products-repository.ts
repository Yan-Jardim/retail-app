import {
  createProductRecord,
  deleteProductRecord,
  listProducts,
  updateProductRecord,
} from '@/src/lib/mirage/server';
import type { ProductInput } from '@/src/types/entities';

export const productsRepository = {
  list: listProducts,
  create: (input: ProductInput) => createProductRecord(input),
  update: (productId: string, input: Omit<ProductInput, 'storeId'>) =>
    updateProductRecord(productId, input),
  remove: (productId: string) => deleteProductRecord(productId),
};
