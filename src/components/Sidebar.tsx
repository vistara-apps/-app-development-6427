import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Plus, 
  Store, 
  TrendingUp, 
  Users, 
  Settings,
  Zap
} from 'lucide-react';
import { cn } from '../lib/utils';

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Create Marketplace', href: '/create', icon: Plus },
  { name: 'My Marketplaces', href: '/marketplaces', icon: Store },
  { name: 'Analytics', href: '/analytics', icon: TrendingUp },
  { name: 'Community', href: '/community', icon: Users },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 bg-dark-surface border-r border-dark-border flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-dark-border">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">BaseLane</h1>
            <p className="text-xs text-gray-400">On-Chain Marketplace</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "text-gray-300 hover:text-white hover:bg-dark-bg"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Stats */}
      <div className="p-4 border-t border-dark-border">
        <div className="bg-dark-bg rounded-lg p-4">
          <h3 className="text-sm font-medium text-white mb-2">Platform Stats</h3>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-400">Total Volume</span>
              <span className="text-accent font-medium">$1.2M</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Active Marketplaces</span>
              <span className="text-white">143</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}