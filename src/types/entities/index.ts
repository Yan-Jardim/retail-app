export type Store = {
  id: string;
  name: string;
  address: string;
  createdAt: string;
};

export type Product = {
  id: string;
  storeId: string;
  name: string;
  category: string;
  price: number;
  createdAt: string;
};

export type StoreSummary = Store & {
  productCount: number;
};

export type ProductWithStore = Product & {
  storeName: string;
};

export type StoreInput = {
  name: string;
  address: string;
};

export type ProductInput = {
  storeId: string;
  name: string;
  category: string;
  price: number;
};
