import { useMemo } from 'react';

import type { ProductWithStore, StoreSummary } from '@/src/types/entities';

export function useStoreMetrics(stores: StoreSummary[], products: ProductWithStore[]) {
  return useMemo(() => {
    const totalStores = stores.length;
    const totalProducts = products.length;
    const averageProducts = totalStores === 0 ? 0 : totalProducts / totalStores;
    const categories = new Set(products.map((product) => product.category));

    return {
      totalStores,
      totalProducts,
      averageProducts,
      categoryCount: categories.size,
    };
  }, [products, stores]);
}
