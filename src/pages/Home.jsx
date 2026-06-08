import { Link } from 'react-router-dom';
import { ArrowRight, Leaf } from '@phosphor-icons/react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function Home() {
  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section className="container section" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <span className="eyebrow">Designing Resourceful Modest Attire</span>
        <h1 style={{ maxWidth: '900px', margin: '0 auto 2rem' }}>
          Uncompromising Modesty.<br/>Unquestionable Ethics.
        </h1>
        <p style={{ maxWidth: '600px', color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.1rem' }}>
          We stand against child labor and fast fashion exploitation. Discover beautifully crafted, artisan-made modest wear that respects both the wearer and the maker.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/shop" className="btn">
            Explore Collection
            <div className="btn-icon-wrapper">
              <ArrowRight weight="bold" />
            </div>
          </Link>
          <Link to="/mission" className="btn btn-secondary">
            Our Mission
          </Link>
        </div>
      </section>

      {/* Editorial Split / Hero Image */}
      <section className="container" style={{ paddingBottom: 'var(--section-py)' }}>
        <div className="card-outer">
          <div className="card-inner" style={{ position: 'relative', height: '70vh', minHeight: '600px', display: 'flex', alignItems: 'flex-end', padding: '3rem' }}>
            <img 
              src="/images/hero.png" 
              alt="Model wearing elegant modest niqab" 
              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }} 
            />
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to top, rgba(42,39,35,0.8) 0%, transparent 60%)', zIndex: 1 }}></div>
            
            <div style={{ position: 'relative', zIndex: 2, color: 'var(--bg-cream)', maxWidth: '600px' }}>
              <h2 style={{ marginBottom: '1rem', color: 'var(--bg-cream)' }}>The Autumn Collection</h2>
              <p style={{ opacity: 0.9, marginBottom: '2rem' }}>Rooted in earth tones and sustainable fabrics. Each piece tells a story of dignity and craftsmanship.</p>
              <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', borderBottom: '1px solid var(--bg-cream)', paddingBottom: '0.25rem' }}>
                Shop the look <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetrical Bento Grid */}
      <section className="container section">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
          <div>
            <span className="eyebrow">Curated Pieces</span>
            <h2>Featured Arrivals</h2>
          </div>
          <Link to="/shop" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
            View All <ArrowRight />
          </Link>
        </div>

        <div className="grid-bento">
          {products.slice(0, 3).map((product, idx) => {
            // Create asymmetrical layout
            let spanClass = 'col-span-12';
            if (idx === 0) spanClass = 'col-span-8 row-span-2';
            else if (idx === 1) spanClass = 'col-span-4';
            else if (idx === 2) spanClass = 'col-span-4';

            return (
              <div key={product.id} style={{ gridColumn: idx === 0 ? 'span 8' : 'span 4' }}>
                 <ProductCard product={product} />
              </div>
            );
          })}
        </div>
      </section>

      {/* Mission Teaser */}
      <section style={{ background: 'var(--bg-taupe)', marginTop: '4rem', padding: '8rem 0' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', maxWidth: '800px' }}>
          <Leaf size={48} weight="light" style={{ color: 'var(--accent-sage)', marginBottom: '2rem' }} />
          <h2 style={{ marginBottom: '1.5rem' }}>Fashion shouldn't cost childhoods.</h2>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem' }}>
            We've developed a rigorous scoring system to evaluate brands on ethical production, ensuring no child labor is involved in the garments we wear.
          </p>
          <Link to="/mission" className="btn btn-secondary">
            Read The Ethical Guide
          </Link>
        </div>
      </section>
    </div>
  );
}
