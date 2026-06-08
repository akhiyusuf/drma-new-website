import { Link } from 'react-router-dom';

export default function Cart() {
  // Simple mocked cart
  return (
    <div style={{ paddingTop: '120px', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ marginBottom: '3rem' }}>Your Bag</h1>
        
        <div style={{ borderBottom: '1px solid var(--border-light)', paddingBottom: '2rem', marginBottom: '2rem' }}>
          <p style={{ color: 'var(--text-muted)' }}>Your bag is currently empty.</p>
        </div>

        <Link to="/shop" className="btn">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
