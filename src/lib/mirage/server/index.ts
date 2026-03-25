import { createServer } from 'miragejs';

import type {
  Product,
  ProductInput,
  ProductWithStore,
  Store,
  StoreInput,
  StoreSummary,
} from '@/src/types/entities';

const seedStores: Store[] = [
  {
    id: 'store-1',
    name: 'Loja Paulista',
    address: 'Av. Paulista, 1450 - Bela Vista, Sao Paulo',
    createdAt: '2026-03-01T09:00:00.000Z',
  },
  {
    id: 'store-2',
    name: 'Loja Moema',
    address: 'Alameda dos Arapanes, 840 - Moema, Sao Paulo',
    createdAt: '2026-03-02T10:30:00.000Z',
  },
  {
    id: 'store-3',
    name: 'Loja Campinas',
    address: 'Rua Conceicao, 410 - Centro, Campinas',
    createdAt: '2026-03-03T14:15:00.000Z',
  },
];

const seedProducts: Product[] = [
  {
    id: 'product-1',
    storeId: 'store-1',
    name: 'Notebook Pro 14',
    category: 'Eletronicos',
    price: 5899.9,
    createdAt: '2026-03-05T11:00:00.000Z',
  },
  {
    id: 'product-2',
    storeId: 'store-1',
    name: 'Mouse Bluetooth Slim',
    category: 'Acessorios',
    price: 149.9,
    createdAt: '2026-03-05T11:10:00.000Z',
  },
  {
    id: 'product-3',
    storeId: 'store-2',
    name: 'Cadeira Ergonomica Flex',
    category: 'Moveis',
    price: 899.9,
    createdAt: '2026-03-06T08:45:00.000Z',
  },
  {
    id: 'product-4',
    storeId: 'store-2',
    name: 'Monitor UltraWide 29',
    category: 'Eletronicos',
    price: 1699.9,
    createdAt: '2026-03-06T09:30:00.000Z',
  },
  {
    id: 'product-5',
    storeId: 'store-3',
    name: 'Organizador Modular',
    category: 'Casa',
    price: 79.9,
    createdAt: '2026-03-07T16:00:00.000Z',
  },
];

let stores = [...seedStores];
let products = [...seedProducts];
let hasStarted = false;

function buildStoreSummary(store: Store): StoreSummary {
  return {
    ...store,
    productCount: products.filter((product) => product.storeId === store.id).length,
  };
}

function buildProductWithStore(product: Product): ProductWithStore {
  const store = stores.find((item) => item.id === product.storeId);

  return {
    ...product,
    storeName: store?.name ?? 'Loja removida',
  };
}

function generateId(prefix: 'store' | 'product') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function ensureMockServer() {
  if (hasStarted) {
    return;
  }

  createServer({
    routes() {
      this.namespace = '';
      this.timing = 350;

      this.get('/stores', () => ({
        stores: stores.map(buildStoreSummary),
      }));

      this.post('/stores', (_, request) => {
        const payload = JSON.parse(request.requestBody) as StoreInput;
        const nextStore: Store = {
          id: generateId('store'),
          name: payload.name.trim(),
          address: payload.address.trim(),
          createdAt: new Date().toISOString(),
        };

        stores = [nextStore, ...stores];

        return { store: buildStoreSummary(nextStore) };
      });

      this.put('/stores/:id', (_, request) => {
        const payload = JSON.parse(request.requestBody) as StoreInput;
        const storeId = request.params.id;

        stores = stores.map((store) =>
          store.id === storeId
            ? {
                ...store,
                name: payload.name.trim(),
                address: payload.address.trim(),
              }
            : store
        );

        const store = stores.find((item) => item.id === storeId);

        return { store: store ? buildStoreSummary(store) : null };
      });

      this.delete('/stores/:id', (_, request) => {
        const storeId = request.params.id;
        stores = stores.filter((store) => store.id !== storeId);
        products = products.filter((product) => product.storeId !== storeId);

        return { ok: true };
      });

      this.get('/products', () => ({
        products: products.map(buildProductWithStore),
      }));

      this.get('/products/:storeId', (_, request) => ({
        products: products
          .filter((product) => product.storeId === request.params.storeId)
          .map(buildProductWithStore),
      }));

      this.post('/products', (_, request) => {
        const payload = JSON.parse(request.requestBody) as ProductInput;
        const nextProduct: Product = {
          id: generateId('product'),
          storeId: payload.storeId,
          name: payload.name.trim(),
          category: payload.category.trim(),
          price: payload.price,
          createdAt: new Date().toISOString(),
        };

        products = [nextProduct, ...products];

        return { product: buildProductWithStore(nextProduct) };
      });

      this.put('/products/:id', (_, request) => {
        const payload = JSON.parse(request.requestBody) as Omit<ProductInput, 'storeId'>;
        const productId = request.params.id;

        products = products.map((product) =>
          product.id === productId
            ? {
                ...product,
                name: payload.name.trim(),
                category: payload.category.trim(),
                price: payload.price,
              }
            : product
        );

        const product = products.find((item) => item.id === productId);

        return { product: product ? buildProductWithStore(product) : null };
      });

      this.delete('/products/:id', (_, request) => {
        products = products.filter((product) => product.id !== request.params.id);

        return { ok: true };
      });
    },
  });

  hasStarted = true;
}

function wait() {
  return new Promise((resolve) => {
    setTimeout(resolve, 180);
  });
}

export async function listStores() {
  await wait();
  return stores.map(buildStoreSummary);
}

export async function createStoreRecord(input: StoreInput) {
  await wait();

  const nextStore: Store = {
    id: generateId('store'),
    name: input.name.trim(),
    address: input.address.trim(),
    createdAt: new Date().toISOString(),
  };

  stores = [nextStore, ...stores];

  return buildStoreSummary(nextStore);
}

export async function updateStoreRecord(storeId: string, input: StoreInput) {
  await wait();

  stores = stores.map((store) =>
    store.id === storeId
      ? {
          ...store,
          name: input.name.trim(),
          address: input.address.trim(),
        }
      : store
  );

  const store = stores.find((item) => item.id === storeId);

  if (!store) {
    throw new Error('Loja nao encontrada.');
  }

  return buildStoreSummary(store);
}

export async function deleteStoreRecord(storeId: string) {
  await wait();
  stores = stores.filter((store) => store.id !== storeId);
  products = products.filter((product) => product.storeId !== storeId);
}

export async function listProducts() {
  await wait();
  return products.map(buildProductWithStore);
}

export async function createProductRecord(input: ProductInput) {
  await wait();

  const nextProduct: Product = {
    id: generateId('product'),
    storeId: input.storeId,
    name: input.name.trim(),
    category: input.category.trim(),
    price: input.price,
    createdAt: new Date().toISOString(),
  };

  products = [nextProduct, ...products];

  return buildProductWithStore(nextProduct);
}

export async function updateProductRecord(
  productId: string,
  input: Omit<ProductInput, 'storeId'>
) {
  await wait();

  products = products.map((product) =>
    product.id === productId
      ? {
          ...product,
          name: input.name.trim(),
          category: input.category.trim(),
          price: input.price,
        }
      : product
  );

  const product = products.find((item) => item.id === productId);

  if (!product) {
    throw new Error('Produto nao encontrado.');
  }

  return buildProductWithStore(product);
}

export async function deleteProductRecord(productId: string) {
  await wait();
  products = products.filter((product) => product.id !== productId);
}
