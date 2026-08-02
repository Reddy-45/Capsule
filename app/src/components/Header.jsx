function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <a href="/" className="logo">ShopBrut</a>
        <nav className="nav">
          <a href="#products">Products</a>
          <a href="#categories">Categories</a>
          <a href="#deals">Deals</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-actions">
          <button className="cart-btn" aria-label="Cart">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            <span className="cart-count">3</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
