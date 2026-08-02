const categories = [
  { name: 'Tops', emoji: '👕', count: 24 },
  { name: 'Bottoms', emoji: '👖', count: 18 },
  { name: 'Outerwear', emoji: '🧥', count: 12 },
  { name: 'Accessories', emoji: '🧢', count: 30 },
  { name: 'Footwear', emoji: '👟', count: 15 },
  { name: 'Limited', emoji: '⭐', count: 8 },
];

function Categories() {
  return (
    <section id="categories" className="section categories-section">
      <div className="section-head">
        <h2>Shop by Category</h2>
        <p>Find exactly what you're looking for.</p>
      </div>
      <div className="categories-grid">
        {categories.map((c) => (
          <a key={c.name} href={`#${c.name.toLowerCase()}`} className="category-card">
            <span className="category-emoji">{c.emoji}</span>
            <span className="category-name">{c.name}</span>
            <span className="category-count">{c.count} items</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export default Categories;
