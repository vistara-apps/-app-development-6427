import { create } from 'zustand';
import { Marketplace, Product, Transaction } from '../types';

interface MarketplaceStore {
  marketplaces: Marketplace[];
  products: Product[];
  transactions: Transaction[];
  
  // Actions
  addMarketplace: (marketplace: Marketplace) => void;
  addProduct: (product: Product) => void;
  addTransaction: (transaction: Transaction) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  
  // Getters
  getMarketplaceById: (id: string) => Marketplace | undefined;
  getProductById: (id: string) => Product | undefined;
  getProductsByMarketplace: (marketplaceId: string) => Product[];
}

// Mock data
const mockMarketplaces: Marketplace[] = [
  {
    id: '1',
    ownerAddress: '0x1234...5678',
    name: 'Digital Art Collective',
    description: 'Premium digital artwork and NFTs from emerging artists',
    logoUrl: 'https://images.unsplash.com/photo-1561998338-13ad7883b20f?w=400',
    creationTimestamp: Date.now() - 86400000,
    chainId: 8453,
    stats: { users: 45, volume: '12.5K', products: 23 }
  },
  {
    id: '2',
    ownerAddress: '0x5678...9012',
    name: 'Vintage Collectibles',
    description: 'Rare vintage items and collectibles marketplace',
    logoUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
    creationTimestamp: Date.now() - 172800000,
    chainId: 8453,
    stats: { users: 32, volume: '8.2K', products: 17 }
  }
];

const mockProducts: Product[] = [
  {
    id: '1',
    marketplaceId: '1',
    name: 'Abstract Genesis #001',
    description: 'First piece in the Abstract Genesis collection',
    imageUrl: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400',
    price: 0.5,
    currency: 'ETH',
    listingTimestamp: Date.now() - 43200000,
    isSold: false,
    sellerAddress: '0x1234...5678'
  },
  {
    id: '2',
    marketplaceId: '1',
    name: 'Cosmic Dreams',
    description: 'A journey through space and time',
    imageUrl: 'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400',
    price: 0.8,
    currency: 'ETH',
    listingTimestamp: Date.now() - 86400000,
    isSold: false,
    sellerAddress: '0x1234...5678'
  },
  {
    id: '3',
    marketplaceId: '2',
    name: 'Vintage Watch Collection',
    description: 'Authenticated vintage Rolex from 1960s',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
    price: 15000,
    currency: 'USDC',
    listingTimestamp: Date.now() - 21600000,
    isSold: true,
    sellerAddress: '0x5678...9012'
  }
];

export const useMarketplaceStore = create<MarketplaceStore>((set, get) => ({
  marketplaces: mockMarketplaces,
  products: mockProducts,
  transactions: [],

  addMarketplace: (marketplace) =>
    set((state) => ({ marketplaces: [...state.marketplaces, marketplace] })),

  addProduct: (product) =>
    set((state) => ({ products: [...state.products, product] })),

  addTransaction: (transaction) =>
    set((state) => ({ transactions: [...state.transactions, transaction] })),

  updateProduct: (id, updates) =>
    set((state) => ({
      products: state.products.map((product) =>
        product.id === id ? { ...product, ...updates } : product
      ),
    })),

  getMarketplaceById: (id) => get().marketplaces.find((m) => m.id === id),

  getProductById: (id) => get().products.find((p) => p.id === id),

  getProductsByMarketplace: (marketplaceId) =>
    get().products.filter((p) => p.marketplaceId === marketplaceId),
}));