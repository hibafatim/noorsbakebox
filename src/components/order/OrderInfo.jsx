function OrderInfo() {
  const quantity = 5;
  const price = 450;
  const delivery = 100;
  const total = price * quantity + delivery;

  return (
    <section
      id="order"
      style={{
        maxWidth: "1100px",
        margin: "3.5rem auto",
        padding: "0 2rem",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff8f0",
          border: "2px solid #e6ccb2",
          borderRadius: "16px",
          padding: "2rem 2.5rem",
          boxShadow: "0 6px 18px rgba(62, 12, 12, 0.06)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1.5rem",
        }}
      >
        <div>
          <span
            style={{
              display: "inline-block",
              backgroundColor: "#fde8e8",
              color: "#7a1c1c",
              fontSize: "0.75rem",
              fontWeight: "bold",
              padding: "0.25rem 0.75rem",
              borderRadius: "999px",
              marginBottom: "0.6rem",
              letterSpacing: "0.5px",
              textTransform: "uppercase",
            }}
          >
            Pre-Order & Pickup
          </span>
          <h2
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "1.65rem",
              color: "#4a1212",
              marginBottom: "0.4rem",
            }}
          >
            Sample Order Summary
          </h2>
          <p
            style={{
              color: "#6b5b53",
              fontSize: "0.95rem",
              lineHeight: "1.6",
            }}
          >
            Fudge Brownies: <strong>Rs {price}</strong> ×{" "}
            <strong>{quantity}</strong> + Rs {delivery} delivery
          </p>
        </div>

        <div
          style={{
            backgroundColor: "#ffffff",
            padding: "1.25rem 1.75rem",
            borderRadius: "12px",
            border: "1px solid #f0e2d8",
            minWidth: "240px",
            textAlign: "right",
          }}
        >
          <div
            style={{
              fontSize: "0.85rem",
              color: "#7a665e",
              marginBottom: "0.25rem",
            }}
          >
            Order Total
          </div>
          <div
            style={{
              fontSize: "1.45rem",
              fontWeight: "bold",
              color: "#7a1c1c",
              marginBottom: "0.4rem",
            }}
          >
            Rs {total}
          </div>
          <div style={{ fontSize: "0.82rem", color: "#6b5b53" }}>
            WhatsApp: 0300-1234567
          </div>
        </div>
      </div>
    </section>
  );
}

export default OrderInfo;