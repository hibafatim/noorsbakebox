import { useState } from "react";

function ProductCard({ product, inCart, onToggleCart }) {
  const [liked, setLiked] = useState(false);
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const title = product.name || product.title;

  return (
    <div className="product-card">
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

        <button onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>-</button>
        <span style={{ margin: "0 8px" }}>{qty}</span>
        <button onClick={() => setQty(qty + 1)}>+</button>
      </div>

      <button className={inCart ? "chip on" : ""} onClick={onToggleCart}>
        {inCart ? "Remove" : "Add"}
      </button>
    </div>
  );
}

export default ProductCard;