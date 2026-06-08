import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ShoppingBag } from '@phosphor-icons/react';
import { products } from '../data/products';

export default function Product() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);

  if (!product) return <div className="container section text-center"><h2>Product Not Found</h2></div>;

  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedMaterial, setSelectedMaterial] = useState(product.materials[0]);

  return (
    <div style={{ paddingTop: '100px', paddingBottom: '8rem' }}>
      <div className="container">
        <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
          <ArrowLeft /> Back to Shop
        </Link>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem' }}>
          {/* Image Side */}
          <div className="card-outer">
            <div className="card-inner" style={{ padding: '1rem' }}>
              <img 
                src={product.image} 
                alt={product.name} 
                style={{ width: '100%', height: 'auto', borderRadius: 'calc(var(--radius-inner) - 0.5rem)' }} 
              />
            </div>
          </div>

          {/* Details Side */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
              {product.tags.map(tag => (
                <span key={tag} className={`badge ${tag === 'Artisan Made' ? 'artisan' : ''}`}>{tag}</span>
              ))}
            </div>
            
            <h1 style={{ marginBottom: '0.5rem', fontSize: '2.5rem' }}>{product.name}</h1>
            <p style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '2rem' }}>${product.price.toFixed(2)}</p>
            
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '3rem' }}>
              {product.description}
            </p>

            {/* Selectors */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '3rem' }}>
              
              {/* Color */}
              <div>
                <span style={{ display: 'block', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, marginBottom: '0.75rem' }}>
                  Color: {selectedColor}
                </span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {product.colors.map(color => (
                    <button 
                      key={color} 
                      onClick={() => setSelectedColor(color)}
                      style={{ 
                        padding: '0.5rem 1.5rem', 
                        borderRadius: '999px',
                        border: `1px solid ${selectedColor === color ? 'var(--text-espresso)' : 'var(--border-light)'}`,
                        background: selectedColor === color ? 'var(--text-espresso)' : 'transparent',
                        color: selectedColor === color ? 'var(--bg-cream)' : 'var(--text-espresso)',
                        cursor: 'pointer'
                      }}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size */}
              <div>
                <span style={{ display: 'block', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, marginBottom: '0.75rem' }}>
                  Size: {selectedSize}
                </span>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {product.sizes.map(size => (
                    <button 
                      key={size} 
                      onClick={() => setSelectedSize(size)}
                      style={{ 
                        width: size === 'One Size' ? 'auto' : '3rem', 
                        padding: size === 'One Size' ? '0.5rem 1rem' : '0.5rem 0',
                        textAlign: 'center',
                        borderRadius: '999px',
                        border: `1px solid ${selectedSize === size ? 'var(--text-espresso)' : 'var(--border-light)'}`,
                        background: selectedSize === size ? 'var(--text-espresso)' : 'transparent',
                        color: selectedSize === size ? 'var(--bg-cream)' : 'var(--text-espresso)',
                        cursor: 'pointer'
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Material */}
              {product.materials.length > 1 && (
                <div>
                  <span style={{ display: 'block', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600, marginBottom: '0.75rem' }}>
                    Material: {selectedMaterial}
                  </span>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {product.materials.map(mat => (
                      <button 
                        key={mat} 
                        onClick={() => setSelectedMaterial(mat)}
                        style={{ 
                          padding: '0.5rem 1rem',
                          borderRadius: '999px',
                          border: `1px solid ${selectedMaterial === mat ? 'var(--text-espresso)' : 'var(--border-light)'}`,
                          background: selectedMaterial === mat ? 'var(--text-espresso)' : 'transparent',
                          color: selectedMaterial === mat ? 'var(--bg-cream)' : 'var(--text-espresso)',
                          cursor: 'pointer'
                        }}
                      >
                        {mat}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button className="btn" style={{ width: '100%', justifyContent: 'center', padding: '1rem', fontSize: '1.1rem' }} onClick={() => alert('Added to cart!')}>
              Add to Cart - ${product.price.toFixed(2)}
              <div className="btn-icon-wrapper" style={{ position: 'absolute', right: '1rem' }}>
                <ShoppingBag weight="bold" />
              </div>
            </button>
            <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
              Free UPS Shipping on orders over $150.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
