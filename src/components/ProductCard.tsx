import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { ShoppingCart, Heart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'featured';
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const isFeatured = variant === 'featured';

  return (
    <Card className={`card-hover ${isFeatured ? 'border-accent/30' : ''}`}>
      <div className="aspect-square bg-dark-bg rounded-lg mb-4 overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-white truncate">{product.name}</h3>
          <p className="text-sm text-gray-400 line-clamp-2">{product.description}</p>
        </div>
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-lg font-bold text-accent">
              {product.price} {product.currency}
            </span>
            {!product.isSold && (
              <span className="text-xs text-green-400 ml-2">Available</span>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline">
              <Heart className="w-4 h-4" />
            </Button>
            <Link to={`/product/${product.id}`}>
              <Button size="sm" variant="primary" disabled={product.isSold}>
                <ShoppingCart className="w-4 h-4 mr-1" />
                {product.isSold ? 'Sold' : 'Buy'}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}