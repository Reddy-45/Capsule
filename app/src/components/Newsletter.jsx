function Newsletter() {
  return (
    <section id="deals" className="section newsletter-section">
      <div className="newsletter-inner">
        <h2>Get 15% Off Your First Order</h2>
        <p>Subscribe for exclusive drops, early access, and members-only pricing.</p>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Enter your email"
            className="newsletter-input"
            required
          />
          <button type="submit" className="btn btn-primary btn-subscribe">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}

export default Newsletter;
