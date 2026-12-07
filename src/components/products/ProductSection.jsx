import ProductCard from "./ProductCard";

function ProductSection({
  products = [],
  totalCount = 0,
  search = "",
  onSearchChange,
  cart = {},
  onSetQty,
  onToggleCart,
}) {
  return (
    <section>
      <h2>Our Menu</h2>

      <div style={{ marginBottom: "12px" }}>
        <input
          type="text"
          placeholder="Search treats..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          style={{
            padding: "8px 12px",
            borderRadius: "8px",
            border: "1px solid #d9b9b0",
            width: "260px",
          }}
        />
        <span style={{ marginLeft: "12px" }}>
          Showing {products.length} of {totalCount}
        </span>
      </div>

      {products.length === 0 ? (
        <p>No products match</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => {
            const qty = cart[product.id] || 0;
            return (
              <ProductCard
                key={product.id}
                product={product}
                qty={qty}
                onDecrease={() => onSetQty(product.id, qty - 1)}
                onIncrease={() => onSetQty(product.id, qty + 1)}
                onToggleCart={() => onToggleCart(product.id)}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}

export default ProductSection;