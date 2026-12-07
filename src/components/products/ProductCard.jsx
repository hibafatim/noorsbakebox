import ProductCard from "./ProductCard";

function ProductSection({
  products,
  totalCount,
  search,
  onSearchChange,
  cartIds,
  onToggleCart,
}) {
  return (
    <section>
      <h2>Our Menu</h2>

      {/* Controlled search input */}
      <div style={{ marginBottom: "12px" }}>
        <input
          type="text"
          placeholder="Search treats..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{ padding: "8px 12px", borderRadius: "8px", border: "1px solid #d9b9b0", width: "260px" }}
        />
        <span style={{ marginLeft: "12px" }}>
          Showing {products.length} of {totalCount}
        </span>
      </div>

      {/* Filtered list or empty message */}
      {products.length === 0 ? (
        <p>No products match</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              inCart={cartIds.includes(product.id)}
              onToggleCart={() => onToggleCart(product.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductSection;