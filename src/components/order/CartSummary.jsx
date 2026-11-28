import { cart } from "../../data/cart.js";

function CartSummary() {
  let subtotal = 0;
  for (let i = 0; i < cart.length; i++) {
    subtotal += cart[i].price * cart[i].qty;
  }

  const delivery = subtotal >= 3000 ? 0 : 100;
  const total = subtotal + delivery;

  return (
    <section
      style={{
        maxWidth: "600px",
        margin: "3rem auto",
        padding: "0 2rem",
      }}
    >
      <div
        style={{
          backgroundColor: "#fdf6ee",
          border: "1px solid #ead8c7",
          borderRadius: "14px",
          padding: "1.75rem",
          boxShadow: "0 4px 12px rgba(62, 12, 12, 0.05)",
        }}
      >
        <h3
          style={{
            fontSize: "0.95rem",
            fontWeight: "800",
            letterSpacing: "0.8px",
            color: "#6e1b1b",
            marginTop: 0,
            marginBottom: "1.25rem",
            textTransform: "uppercase",
          }}
        >
          Your Box
        </h3>

        {cart.length === 0 ? (
          <p
            style={{
              textAlign: "center",
              color: "#6b5b53",
              fontSize: "1rem",
              margin: "1.5rem 0",
            }}
          >
            Your box is empty. Add something yummy!
          </p>
        ) : (
          <div>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0.65rem 0",
                  borderBottom: "1px dashed #e0cfc0",
                  color: "#3e1c1c",
                  fontSize: "0.95rem",
                }}
              >
                <span>
                  {item.name} × {item.qty}
                </span>
                <span style={{ fontWeight: "700" }}>
                  Rs {item.price * item.qty}
                </span>
              </div>
            ))}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0.65rem 0",
                borderBottom: "1px dashed #e0cfc0",
                color: "#3e1c1c",
                fontSize: "0.95rem",
              }}
            >
              <span>Delivery</span>
              <span style={{ fontWeight: "700" }}>
                {delivery === 0 ? "Free" : `Rs ${delivery}`}
              </span>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingTop: "0.9rem",
                fontSize: "1.1rem",
                fontWeight: "800",
                color: "#6e1b1b",
              }}
            >
              <span>Total</span>
              <span>Rs {total}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default CartSummary;