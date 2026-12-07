function CartSummary({ cartItems = [], onRemove, onClearCart }) {
  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.price || 0) * item.qty,
    0
  );

  return (
    <section
      style={{
        marginTop: "24px",
        padding: "16px",
        border: "1px solid #d9b9b0",
        borderRadius: "12px",
      }}
    >
      <h2>Your Cart</h2>

      {cartItems.length === 0 ? (
        <p>Your cart is empty. Add some treats from the menu!</p>
      ) : (
        <div>
          <ul>
            {cartItems.map((item) => (
              <li key={item.id} style={{ marginBottom: "8px" }}>
                <span>
                  {item.name || item.title} × {item.qty} — Rs.{" "}
                  {Number(item.price || 0) * item.qty}{" "}
                </span>
                <button className="chip" onClick={() => onRemove(item.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <p>
            <strong>Total: Rs. {total}</strong>
          </p>

          <button onClick={onClearCart}>Clear cart</button>
        </div>
      )}
    </section>
  );
}

export default CartSummary;