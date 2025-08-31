import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  ShoppingCart,
  User,
  Calendar,
  Tag
} from 'lucide-react';
import { useMarketplaceStore } from '../store/useMarketplaceStore';
import { truncateAddress } from '../lib/utils';

export function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const { getProductById, getMarketplaceById, updateProduct } = useMarketplaceStore();
  
  const product = getProductById(id!);
  const marketplace = product ? getMarketplaceById(product.marketplaceId) : null;
  
  const [isPurchasing, setIsPurchasing] = useState(false);

  if (!product || !marketplace) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-white">Product not found</h1>
        <Link to="/">
          <Button className="mt-4">Back to Dashboard</Button>
        </Link>
      </div>
    );
  }

  const handlePurchase = async () => {
    setIsPurchasing(true);
    
    // Simulate transaction
    setTimeout(() => {
      updateProduct(product.id, { isSold: true });
      setIsPurchasing(false);
      alert('Purchase successful! 🎉');
    }, 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link to={`/marketplace/${marketplace.id}`}>
          <Button variant="outline" size="sm">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-semibold text-white">{product.name}</h1>
          <p className="text-gray-400">
            in <Link to={`/marketplace/${marketplace.id}`} className="text-accent hover:underline">
              {marketplace.name}
            </Link>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Product Image */}
        <div className="space-y-4">
          <div className="aspect-square bg-dark-bg rounded-lg overflow-hidden">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1">
              <Heart className="w-4 h-4 mr-2" />
              Add to Wishlist
            </Button>
            <Button variant="outline" className="flex-1">
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <Card>
            <div className="space-y-4">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">{product.name}</h2>
                <p className="text-gray-400">{product.description}</p>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-3xl font-bold text-accent">
                    {product.price} {product.currency}
                  </span>
                  {product.isSold ? (
                    <span className="block text-sm text-red-400 mt-1">Sold Out</span>
                  ) : (
                    <span className="block text-sm text-green-400 mt-1">Available</span>
                  )}
                </div>
                
                {!product.isSold && (
                  <Button 
                    size="lg" 
                    onClick={handlePurchase}
                    disabled={isPurchasing}
                    className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    {isPurchasing ? 'Processing...' : 'Buy Now'}
                  </Button>
                )}
              </div>
            </div>
          </Card>

          {/* Product Information */}
          <Card>
            <h3 className="text-lg font-semibold text-white mb-4">Product Information</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <User className="w-5 h-5 text-gray-400" />
                <div>
                  <span className="text-sm text-gray-400">Seller</span>
                  <p className="text-white">{truncateAddress(product.sellerAddress)}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div>
                  <span className="text-sm text-gray-400">Listed</span>
                  <p className="text-white">
                    {new Date(product.listingTimestamp).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Tag className="w-5 h-5 text-gray-400" />
                <div>
                  <span className="text-sm text-gray-400">Token Standard</span>
                  <p className="text-white">{product.tokenStandard || 'ERC721'}</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Marketplace Info */}
          <Card>
            <h3 className="text-lg font-semibold text-white mb-4">Marketplace</h3>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">{marketplace.name.charAt(0)}</span>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-white">{marketplace.name}</h4>
                <p className="text-sm text-gray-400">{marketplace.description}</p>
              </div>
              <Link to={`/marketplace/${marketplace.id}`}>
                <Button variant="outline" size="sm">
                  Visit Marketplace
                </Button>
              </Link>
            </div>
          </Card>

          {/* Security Notice */}
          <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
            <h4 className="text-sm font-medium text-white mb-2">🔒 Secure Transaction</h4>
            <p className="text-xs text-gray-400">
              This transaction is secured by smart contracts on the Base blockchain. 
              Funds are held in escrow until delivery is confirmed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}