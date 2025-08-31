import React from 'react';
import { Link } from 'react-router-dom';
import { StatsCard } from '../components/StatsCard';
import { MarketplaceCard } from '../components/MarketplaceCard';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/ui/Button';
import { 
  Store, 
  TrendingUp, 
  Users, 
  Wallet,
  Plus,
  ArrowRight
} from 'lucide-react';
import { useMarketplaceStore } from '../store/useMarketplaceStore';

export function Dashboard() {
  const { marketplaces, products } = useMarketplaceStore();
  
  const featuredProducts = products.slice(0, 4);
  const recentMarketplaces = marketplaces.slice(0, 3);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-5xl font-bold text-white mb-4">
          Your On-Chain Marketplace,<br />
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Built in Minutes
          </span>
        </h1>
        <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
          Create and manage your own on-chain marketplaces for digital or physical goods, 
          with streamlined transactions facilitated by smart contracts.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link to="/create">
            <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
              <Plus className="w-5 h-5 mr-2" />
              Create Marketplace
            </Button>
          </Link>
          <Button size="lg" variant="outline">
            View Documentation
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Marketplaces"
          value="143"
          change="+12% from last month"
          icon={Store}
          trend="up"
        />
        <StatsCard
          title="Total Volume"
          value="$1.2M"
          change="+8% from last month"
          icon={TrendingUp}
          trend="up"
        />
        <StatsCard
          title="Active Users"
          value="2,847"
          change="+15% from last month"
          icon={Users}
          trend="up"
        />
        <StatsCard
          title="Avg. Transaction"
          value="$420"
          change="-3% from last month"
          icon={Wallet}
          trend="down"
        />
      </div>

      {/* Featured Products */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-white">Featured Products</h2>
          <Button variant="outline" size="sm">
            View All
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} variant="featured" />
          ))}
        </div>
      </div>

      {/* Recent Marketplaces */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-white">Popular Marketplaces</h2>
          <Button variant="outline" size="sm">
            View All
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {recentMarketplaces.map((marketplace) => (
            <MarketplaceCard key={marketplace.id} marketplace={marketplace} />
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-8 text-center">
        <h3 className="text-2xl font-semibold text-white mb-4">
          Ready to launch your marketplace?
        </h3>
        <p className="text-gray-400 mb-6">
          Join thousands of creators building the future of commerce on-chain
        </p>
        <Link to="/create">
          <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
            Get Started Now
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </Link>
      </div>
    </div>
  );
}