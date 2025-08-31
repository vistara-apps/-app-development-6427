import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Store, Users, TrendingUp } from 'lucide-react';
import { Marketplace } from '../types';

interface MarketplaceCardProps {
  marketplace: Marketplace;
  variant?: 'default' | 'compact';
}

export function MarketplaceCard({ marketplace, variant = 'default' }: MarketplaceCardProps) {
  const isCompact = variant === 'compact';

  return (
    <Card className="card-hover">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0">
          <Store className="w-6 h-6 text-white" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-white truncate">{marketplace.name}</h3>
          <p className="text-sm text-gray-400 mt-1 line-clamp-2">{marketplace.description}</p>
          
          {!isCompact && (
            <div className="flex items-center gap-4 mt-3 text-xs text-gray-400">
              <div className="flex items-center gap-1">
                <Users className="w-3 h-3" />
                <span>{marketplace.stats.users} users</span>
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                <span>${marketplace.stats.volume}</span>
              </div>
            </div>
          )}
        </div>
        
        <div className="flex flex-col gap-2">
          <Link to={`/marketplace/${marketplace.id}`}>
            <Button size="sm" variant="outline">
              View
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}