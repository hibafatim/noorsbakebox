import { useState } from "react";

function ProductCard({ product, qty = 0, onDecrease, onIncrease, onToggleCart }) {
  const [liked, setLiked] = useState(false);

  if (!product) return null;

  const title = product.name || product.title;
  const inCart = qty > 0;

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

      <div style={{ marginBottom: "8px" }}>
        <button
          className={liked ? "chip on" : "chip"}
          onClick={() => setLiked(!liked)}
        >
          {liked ? "♥ Liked" : "♡ Like"}
        </button>

        <button onClick={onDecrease} disabled={qty === 0}>
          -
        </button>
        <span style={{ margin: "0 8px" }}>{qty}</span>
        <button onClick={onIncrease}>+</button>
      </div>

      <button className={inCart ? "chip on" : ""} onClick={onToggleCart}>
        {inCart ? "Remove" : "Add"}
      </button>
    </div>
  );
}

export default ProductCard;