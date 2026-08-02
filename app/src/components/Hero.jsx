function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">
          Fresh Styles.{'\n'}
          <span className="hero-accent">Zero Fluff.</span>
        </h1>
        <p className="hero-subtitle">
          Streetwear that doesn't quit. Bold fits, heavy drops, every month.
        </p>
        <div className="hero-actions">
          <a href="#products" className="btn btn-primary">Shop Now</a>
          <a href="#deals" className="btn btn-secondary">View Deals</a>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-box box-1">🔥</div>
        <div className="hero-box box-2">👕</div>
        <div className="hero-box box-3">💥</div>
      </div>
    </section>
  );
}

export default Hero;
