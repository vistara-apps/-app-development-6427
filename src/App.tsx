import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import { Dashboard } from './pages/Dashboard';
import { CreateMarketplace } from './pages/CreateMarketplace';
import { MarketplaceDetail } from './pages/MarketplaceDetail';
import { ProductDetail } from './pages/ProductDetail';

function App() {
  return (
    <Router>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create" element={<CreateMarketplace />} />
          <Route path="/marketplace/:id" element={<MarketplaceDetail />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
      </AppShell>
    </Router>
  );
}

export default App;