import { useState } from "react";

function ProductCard({ product, qty = 0, onDecrease, onIncrease }) {
  const [liked, setLiked] = useState(false);

  if (!product) return null;

  const title = product.name || product.title;

  return (
    <div className="product-card">
      {product.image && (
        <img
          src={product.image}
          alt={title}
          className="product-image"
        />
      )}

      <h3>{title}</h3>
      {product.description && <p>{product.description}</p>}
      <p>Rs. {product.price}</p>

      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <button
          className={liked ? "chip on" : "chip"}
          onClick={() => setLiked(!liked)}
        >
          {liked ? "♥ Liked" : "♡ Like"}
        </button>

        <button onClick={onDecrease} disabled={qty === 0}>
          -
        </button>
        <span>{qty}</span>
        <button onClick={onIncrease}>+</button>
      </div>
    </div>
  );
}

export default ProductCard;