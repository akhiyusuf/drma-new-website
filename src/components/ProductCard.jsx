import { Link } from 'react-router-dom';
import { ArrowRight } from '@phosphor-icons/react';

export default function ProductCard({ product, layoutClass }) {
  return (
    <Link to={`/product/${product.id}`} className={`card-outer ${layoutClass || ''}`} style={{ display: 'block', textDecoration: 'none' }}>
      <div className="card-inner" style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '2rem', flexGrow: 1 }}>
          <img src={product.image} alt={product.name} style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '1rem', marginBottom: '1.5rem' }} />
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
            {product.tags.map(tag => (
              <span key={tag} className={`badge ${tag === 'Artisan Made' ? 'artisan' : ''}`}>{tag}</span>
            ))}
          </div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{product.name}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>{product.description.substring(0, 80)}...</p>
        </div>
        <div style={{ padding: '1.5rem 2rem', borderTop: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: '600', fontSize: '1.25rem' }}>${product.price.toFixed(2)}</span>
          <div className="btn-icon-wrapper" style={{ background: 'var(--text-espresso)', color: 'var(--bg-cream)' }}>
            <ArrowRight weight="bold" />
          </div>
        </div>
      </div>
    </Link>
  );
}
