import { useState } from 'react';
import './App.css';
import { CartProvider, useCart } from './state/CartContext';
import Header from './components/Header';
import BottomNav, { type Tab } from './components/BottomNav';
import CartDrawer from './components/CartDrawer';
import ExperimentGoals from './components/ExperimentGoals';
import HomePage from './pages/HomePage';

function InsightsPage() {
  const { resetDemo } = useCart();
  return (
    <main className="insights-page">
      <ExperimentGoals />
      <button
        type="button"
        className="secondary-button"
        onClick={() => {
          if (window.confirm('Reset all demo data? This clears your cart and reminder preferences.')) {
            resetDemo();
          }
        }}
      >
        Reset demo data
      </button>
    </main>
  );
}

function AppShell() {
  const [tab, setTab] = useState<Tab>('home');
  const [search, setSearch] = useState('');
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <div className="app-shell">
      <Header search={search} onSearchChange={setSearch} onCartClick={() => setCartOpen(true)} />

      {tab === 'home' ? <HomePage search={search} /> : <InsightsPage />}

      <BottomNav active={tab} onChange={setTab} onCartClick={() => setCartOpen(true)} />

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppShell />
    </CartProvider>
  );
}
