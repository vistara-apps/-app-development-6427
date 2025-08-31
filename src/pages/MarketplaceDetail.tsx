import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { ProductCard } from '../components/ProductCard';
import { 
  ArrowLeft, 
  Plus, 
  Store, 
  Users, 
  TrendingUp,
  Settings,
  Upload
} from 'lucide-react';
import { useMarketplaceStore } from '../store/useMarketplaceStore';
import { generateId } from '../lib/utils';

export function MarketplaceDetail() {
  const { id } = useParams<{ id: string }>();
  const { getMarketplaceById, getProductsByMarketplace, addProduct } = useMarketplaceStore();
  
  const marketplace = getMarketplaceById(id!);
  const products = getProductsByMarketplace(id!);
  
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: ''
  });

  if (!marketplace) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-white">Marketplace not found</h1>
        <Link to="/">
          <Button className="mt-4">Back to Dashboard</Button>
        </Link>
      </div>
    );
  }

  const handleAddProduct = () => {
    if (newProduct.name && newProduct.description && newProduct.price) {
      const product = {
        id: generateId(),
        marketplaceId: id!,
        name: newProduct.name,
        description: newProduct.description,
        imageUrl: newProduct.imageUrl || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400',
        price: parseFloat(newProduct.price),
        currency: 'USDC',
        listingTimestamp: Date.now(),
        isSold: false,
        sellerAddress: '0x1234...5678'
      };
      
      addProduct(product);
      setNewProduct({ name: '', description: '', price: '', imageUrl: '' });
      setShowAddProduct(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/">
            <Button variant="outline" size="sm">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Store className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-semibold text-white">{marketplace.name}</h1>
              <p className="text-gray-400">{marketplace.description}</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
          <Button onClick={() => setShowAddProduct(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Product
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Products</p>
              <p className="text-2xl font-bold text-white">{products.length}</p>
            </div>
            <Store className="w-8 h-8 text-primary" />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Active Users</p>
              <p className="text-2xl font-bold text-white">{marketplace.stats.users}</p>
            </div>
            <Users className="w-8 h-8 text-primary" />
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total Volume</p>
              <p className="text-2xl font-bold text-white">${marketplace.stats.volume}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-primary" />
          </div>
        </Card>
      </div>

      {/* Add Product Modal */}
      {showAddProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl mx-4">
            <h2 className="text-xl font-semibold text-white mb-6">Add New Product</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">Product Name</label>
                <Input
                  placeholder="Enter product name"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white mb-2">Description</label>
                <textarea
                  className="flex w-full rounded-md border border-dark-border bg-dark-bg px-3 py-2 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-dark-surface resize-none"
                  rows={3}
                  placeholder="Describe your product"
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white mb-2">Price (USDC)</label>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white mb-2">Image URL</label>
                <Input
                  placeholder="https://example.com/image.jpg"
                  value={newProduct.imageUrl}
                  onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
                />
              </div>
            </div>
            
            <div className="flex justify-end gap-3 mt-6">
              <Button variant="outline" onClick={() => setShowAddProduct(false)}>
                Cancel
              </Button>
              <Button onClick={handleAddProduct}>
                <Upload className="w-4 h-4 mr-2" />
                List Product
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Products Grid */}
      <div>
        <h2 className="text-2xl font-semibold text-white mb-6">Products</h2>
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <Card className="text-center py-12">
            <Store className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">No products yet</h3>
            <p className="text-gray-400 mb-6">Start by adding your first product to this marketplace</p>
            <Button onClick={() => setShowAddProduct(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add First Product
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}