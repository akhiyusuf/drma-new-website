export default function Account() {
  return (
    <div style={{ paddingTop: '120px', minHeight: '80vh' }}>
      <div className="container" style={{ maxWidth: '600px' }}>
        <h1 style={{ marginBottom: '3rem', textAlign: 'center' }}>My Account</h1>
        
        <div className="card-outer">
          <div className="card-inner" style={{ padding: '3rem' }}>
            <h3 style={{ marginBottom: '2rem' }}>Sign In</h3>
            <form>
              <div className="input-group">
                <label className="input-label">Email Address</label>
                <input type="email" className="input-field" placeholder="Enter your email" />
              </div>
              <div className="input-group" style={{ marginBottom: '2.5rem' }}>
                <label className="input-label">Password</label>
                <input type="password" className="input-field" placeholder="Enter your password" />
              </div>
              <button type="button" className="btn" style={{ width: '100%', justifyContent: 'center' }}>
                Sign In
              </button>
            </form>
            <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              Don't have an account? <a href="#" style={{ color: 'var(--text-espresso)', fontWeight: 600 }}>Create one</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
