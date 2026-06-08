import { useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [activeTag, setActiveTag] = useState('All');
  
  const tags = ['All', 'Ethically Sourced', 'Artisan Made'];

  const filteredProducts = activeTag === 'All' 
    ? products 
    : products.filter(p => p.tags.includes(activeTag));

  return (
    <div style={{ paddingTop: '120px' }}>
      <section className="container">
        <div className="text-center" style={{ marginBottom: '4rem' }}>
          <h1 style={{ marginBottom: '1rem' }}>The Collection</h1>
          <p style={{ color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto' }}>
            Thoughtfully designed, responsibly made. Every piece in our collection is crafted to honor modesty and ethical labor practices.
          </p>
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '4rem', flexWrap: 'wrap' }}>
          {tags.map(tag => (
            <button 
              key={tag}
              onClick={() => setActiveTag(tag)}
              style={{
                padding: '0.5rem 1.5rem',
                borderRadius: '999px',
                border: `1px solid ${activeTag === tag ? 'var(--text-espresso)' : 'var(--border-light)'}`,
                background: activeTag === tag ? 'var(--text-espresso)' : 'transparent',
                color: activeTag === tag ? 'var(--bg-cream)' : 'var(--text-espresso)',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                transition: 'all 0.3s ease'
              }}
            >
              {tag}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem', marginBottom: '8rem' }}>
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
