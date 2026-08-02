const products = [
  { id: 1, name: 'Brut Hoodie', price: 79, emoji: '🧥', tag: 'Best Seller' },
  { id: 2, name: 'Drop Tee', price: 39, emoji: '👕', tag: 'New' },
  { id: 3, name: 'Cargo Pants', price: 89, emoji: '👖', tag: 'Sale' },
  { id: 4, name: 'Snapback Cap', price: 29, emoji: '🧢', tag: 'New' },
  { id: 5, name: 'Denim Jacket', price: 119, emoji: '🧥' },
  { id: 6, name: 'Chunky Sneakers', price: 99, emoji: '👟', tag: 'Best Seller' },
];

function FeaturedProducts() {
  return (
    <section id="products" className="section products-section">
      <div className="section-head">
        <h2>Featured Drops</h2>
        <p>Fresh inventory added weekly — grab 'em before they're gone.</p>
      </div>
      <div className="products-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <div className="product-emoji">{p.emoji}</div>
            <div className="product-info">
              <h3>{p.name}</h3>
              <span className="product-price">${p.price}</span>
            </div>
            {p.tag && <span className="product-tag">{p.tag}</span>}
            <button className="btn btn-add">Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;
