import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { ArrowLeft, Store, Zap, ShoppingBag } from 'lucide-react';
import { useMarketplaceStore } from '../store/useMarketplaceStore';
import { generateId } from '../lib/utils';
import { MarketplaceTemplate } from '../types';

const templates: MarketplaceTemplate[] = [
  {
    id: 'nft',
    name: 'NFT Marketplace',
    description: 'Perfect for digital art, collectibles, and unique assets',
    contractType: 'ERC721',
    features: ['Unique ownership', 'Royalty support', 'Metadata storage']
  },
  {
    id: 'multi',
    name: 'Multi-Edition Marketplace',
    description: 'For limited editions and bulk digital goods',
    contractType: 'ERC1155',
    features: ['Multiple copies', 'Batch transfers', 'Lower gas costs']
  },
  {
    id: 'physical',
    name: 'Physical Goods',
    description: 'For real-world items with tokenized ownership',
    contractType: 'Custom',
    features: ['Escrow service', 'Delivery tracking', 'Dispute resolution']
  }
];

export function CreateMarketplace() {
  const navigate = useNavigate();
  const { addMarketplace } = useMarketplaceStore();
  
  const [step, setStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    logoUrl: ''
  });

  const handleNext = () => {
    if (step === 1 && selectedTemplate) {
      setStep(2);
    } else if (step === 2 && formData.name && formData.description) {
      setStep(3);
    }
  };

  const handleBack = () => {
    if (step === 1) {
      navigate('/');
    } else {
      setStep(step - 1);
    }
  };

  const handleCreate = () => {
    const marketplace = {
      id: generateId(),
      ownerAddress: '0x1234...5678', // Would be actual wallet address
      name: formData.name,
      description: formData.description,
      logoUrl: formData.logoUrl || 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400',
      creationTimestamp: Date.now(),
      chainId: 8453,
      stats: { users: 0, volume: '0', products: 0 }
    };
    
    addMarketplace(marketplace);
    navigate(`/marketplace/${marketplace.id}`);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Button variant="outline" size="sm" onClick={handleBack}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-semibold text-white">Create Marketplace</h1>
          <p className="text-gray-400">Step {step} of 3</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-dark-border rounded-full h-2 mb-8">
        <div 
          className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      {/* Step 1: Choose Template */}
      {step === 1 && (
        <div className="space-y-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-white mb-2">Choose a Template</h2>
            <p className="text-gray-400">Select the type of marketplace that fits your needs</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {templates.map((template) => (
              <Card
                key={template.id}
                className={`cursor-pointer transition-all ${
                  selectedTemplate === template.id
                    ? 'border-primary ring-2 ring-primary/20'
                    : 'hover:border-primary/50'
                }`}
                onClick={() => setSelectedTemplate(template.id)}
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg mx-auto mb-4 flex items-center justify-center">
                    {template.id === 'nft' && <Store className="w-8 h-8 text-white" />}
                    {template.id === 'multi' && <Zap className="w-8 h-8 text-white" />}
                    {template.id === 'physical' && <ShoppingBag className="w-8 h-8 text-white" />}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{template.name}</h3>
                  <p className="text-sm text-gray-400 mb-4">{template.description}</p>
                  <div className="space-y-1">
                    {template.features.map((feature, index) => (
                      <div key={index} className="text-xs text-accent">
                        • {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: Marketplace Details */}
      {step === 2 && (
        <div className="space-y-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-white mb-2">Marketplace Details</h2>
            <p className="text-gray-400">Tell us about your marketplace</p>
          </div>
          
          <Card className="max-w-2xl mx-auto">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Marketplace Name *
                </label>
                <Input
                  placeholder="Enter marketplace name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Description *
                </label>
                <textarea
                  className="flex w-full rounded-md border border-dark-border bg-dark-bg px-3 py-2 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-dark-surface resize-none"
                  rows={4}
                  placeholder="Describe what your marketplace is about"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Logo URL (Optional)
                </label>
                <Input
                  placeholder="https://example.com/logo.png"
                  value={formData.logoUrl}
                  onChange={(e) => setFormData({ ...formData, logoUrl: e.target.value })}
                />
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Step 3: Deploy */}
      {step === 3 && (
        <div className="space-y-6">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-white mb-2">Deploy Your Marketplace</h2>
            <p className="text-gray-400">Review and deploy your smart contract</p>
          </div>
          
          <Card className="max-w-2xl mx-auto">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Marketplace Summary</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Name:</span>
                    <span className="text-white">{formData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Template:</span>
                    <span className="text-white">
                      {templates.find(t => t.id === selectedTemplate)?.name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Blockchain:</span>
                    <span className="text-white">Base</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Deployment Cost:</span>
                    <span className="text-accent">~0.001 ETH</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-dark-bg rounded-lg p-4">
                <h4 className="text-sm font-medium text-white mb-2">What happens next?</h4>
                <ul className="text-xs text-gray-400 space-y-1">
                  <li>• Smart contract will be deployed to Base network</li>
                  <li>• Your marketplace will be available immediately</li>
                  <li>• You can start listing products right away</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Footer */}
      <div className="flex justify-between items-center mt-8">
        <Button variant="outline" onClick={handleBack}>
          {step === 1 ? 'Cancel' : 'Back'}
        </Button>
        
        <Button
          onClick={step === 3 ? handleCreate : handleNext}
          disabled={
            (step === 1 && !selectedTemplate) ||
            (step === 2 && (!formData.name || !formData.description))
          }
        >
          {step === 3 ? 'Deploy Marketplace' : 'Next'}
        </Button>
      </div>
    </div>
  );
}