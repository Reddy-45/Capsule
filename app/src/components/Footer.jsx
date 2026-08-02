function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-inner">
        <div className="footer-col">
          <h4>ShopBrut</h4>
          <p>Bold streetwear for the bold generation.</p>
        </div>
        <div className="footer-col">
          <h4>Shop</h4>
          <a href="#products">All Products</a>
          <a href="#categories">Categories</a>
          <a href="#deals">Sale</a>
        </div>
        <div className="footer-col">
          <h4>Support</h4>
          <a href="#contact">Contact Us</a>
          <a href="#faq">FAQ</a>
          <a href="#shipping">Shipping & Returns</a>
        </div>
        <div className="footer-col">
          <h4>Follow</h4>
          <div className="footer-social">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="Twitter">X</a>
            <a href="#" aria-label="TikTok">TT</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 ShopBrut. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
