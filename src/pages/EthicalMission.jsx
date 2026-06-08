import { ShieldCheck, Leaf, Users } from '@phosphor-icons/react';

export default function EthicalMission() {
  const brandScores = [
    { name: 'DRMA', score: 98, color: 'var(--accent-sage)', note: 'Zero child labor. Living wages. Organic materials.' },
    { name: 'Fast Fashion Brand X', score: 32, color: '#C0392B', note: 'Opaque supply chain. Poverty wages. High environmental impact.' },
    { name: 'Fast Fashion Brand Y', score: 45, color: '#D35400', note: 'Basic compliance but lacks transparency on raw materials.' },
    { name: 'Fast Fashion Brand Z', score: 28, color: '#C0392B', note: 'Multiple labor violations reported in Tier 2 factories.' },
  ];

  return (
    <div style={{ paddingTop: '120px' }}>
      <section className="container">
        <div className="text-center" style={{ marginBottom: '6rem' }}>
          <span className="eyebrow">Our Commitment</span>
          <h1 style={{ marginBottom: '2rem' }}>Transparency Above All.</h1>
          <p style={{ color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto', fontSize: '1.2rem' }}>
            We believe that modest clothing should not come at the cost of another person's dignity. 
            Child labor and fast fashion exploitation have no place in our wardrobe.
          </p>
        </div>

        {/* Feature Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '8rem' }}>
          <div className="card-outer">
            <div className="card-inner" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
              <ShieldCheck size={48} style={{ color: 'var(--text-espresso)', marginBottom: '1.5rem' }} weight="light" />
              <h3 style={{ marginBottom: '1rem' }}>Zero Child Labor</h3>
              <p style={{ color: 'var(--text-muted)' }}>We personally audit our artisan partners to ensure no child labor is used at any stage of production.</p>
            </div>
          </div>
          <div className="card-outer">
            <div className="card-inner" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
              <Users size={48} style={{ color: 'var(--text-espresso)', marginBottom: '1.5rem' }} weight="light" />
              <h3 style={{ marginBottom: '1rem' }}>Artisan Empowerment</h3>
              <p style={{ color: 'var(--text-muted)' }}>We pay living wages directly to the women who weave and sew our garments, supporting their independence.</p>
            </div>
          </div>
          <div className="card-outer">
            <div className="card-inner" style={{ padding: '3rem 2rem', textAlign: 'center' }}>
              <Leaf size={48} style={{ color: 'var(--text-espresso)', marginBottom: '1.5rem' }} weight="light" />
              <h3 style={{ marginBottom: '1rem' }}>Earth-First Materials</h3>
              <p style={{ color: 'var(--text-muted)' }}>We source organic cotton, peace silk, and recycled fabrics to minimize our environmental footprint.</p>
            </div>
          </div>
        </div>

        {/* Scoring System */}
        <div style={{ maxWidth: '800px', margin: '0 auto', marginBottom: '8rem' }}>
          <h2 className="text-center" style={{ marginBottom: '3rem' }}>The Industry Ethics Score</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', textAlign: 'center' }}>
            We evaluate brands based on supply chain transparency, living wages, and environmental impact. Here is how we compare to standard fast fashion alternatives.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {brandScores.map(brand => (
              <div key={brand.name} style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '2rem', alignItems: 'center' }}>
                <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>{brand.name}</div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                    <div style={{ 
                      height: '12px', 
                      background: brand.color, 
                      width: `${brand.score}%`, 
                      borderRadius: '999px',
                      transition: 'width 1s ease-out'
                    }}></div>
                    <span style={{ fontWeight: 600, color: brand.color }}>{brand.score}/100</span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{brand.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
