import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Shop from './pages/Shop';
import EthicalMission from './pages/EthicalMission';
import Product from './pages/Product';
import Cart from './pages/Cart';
import Account from './pages/Account';
import { ShoppingBag, User } from '@phosphor-icons/react';

function App() {
  return (
    <>
      <nav className="nav-floating">
        <Link to="/" className="nav-brand">DRMA.</Link>
        <div className="nav-links">
          <Link to="/shop" className="nav-link">Shop</Link>
          <Link to="/mission" className="nav-link">Ethical Mission</Link>
          <Link to="/about" className="nav-link">About</Link>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/account" style={{ color: 'var(--text-espresso)' }}><User size={24} weight="light" /></Link>
          <Link to="/cart" style={{ color: 'var(--text-espresso)' }}><ShoppingBag size={24} weight="light" /></Link>
        </div>
      </nav>

      <main style={{ minHeight: '100dvh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/mission" element={<EthicalMission />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/account" element={<Account />} />
          <Route path="/about" element={<div className="container section text-center"><h2>About DRMA</h2><p style={{marginTop: '2rem', maxWidth: '600px', marginInline: 'auto'}}>Designing Resourceful Modest Attire. We believe in transparency, ethical production, and accessible elegance for Muslim women everywhere.</p></div>} />
        </Routes>
      </main>

      <footer style={{ background: 'var(--bg-taupe)', padding: '4rem 1.5rem', marginTop: '4rem', textAlign: 'center', borderTop: '1px solid var(--border-light)' }}>
        <h3 style={{ fontFamily: 'var(--font-heading)', marginBottom: '1rem' }}>DRMA.</h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '2rem' }}>Designing Resourceful Modest Attire.</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', fontSize: '0.9rem' }}>
          <Link to="/about">About Us</Link>
          <Link to="/mission">Ethics</Link>
          <a href="#">FAQ</a>
          <a href="#">Privacy Policy</a>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '3rem' }}>&copy; 2026 DRMA. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;
