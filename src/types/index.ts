export interface Marketplace {
  id: string;
  ownerAddress: string;
  name: string;
  description: string;
  logoUrl: string;
  creationTimestamp: number;
  chainId: number;
  stats: {
    users: number;
    volume: string;
    products: number;
  };
}

export interface Product {
  id: string;
  marketplaceId: string;
  name: string;
  description: string;
  imageUrl: string;
  price: number;
  currency: string;
  listingTimestamp: number;
  isSold: boolean;
  sellerAddress: string;
  tokenId?: string;
  tokenStandard?: string;
  metadataUrl?: string;
}

export interface Transaction {
  id: string;
  productId: string;
  buyerAddress: string;
  sellerAddress: string;
  amount: number;
  currency: string;
  transactionHash: string;
  status: 'pending' | 'confirmed' | 'failed';
  timestamp: number;
  escrowAddress?: string;
}

export interface User {
  id: string;
  walletAddress: string;
  username: string;
  creationTimestamp: number;
}

export interface MarketplaceTemplate {
  id: string;
  name: string;
  description: string;
  contractType: 'ERC721' | 'ERC1155' | 'Custom';
  features: string[];
}