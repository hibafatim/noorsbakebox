function OrderInfo() {
  return (
    <section
      id="order"
      style={{
        maxWidth: "600px",
        margin: "3rem auto",
        padding: "0 2rem",
        textAlign: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "#fdf6ee",
          border: "1px solid #ead8c7",
          borderRadius: "14px",
          padding: "2rem",
        }}
      >
        <h2
          style={{
            color: "#6e1b1b",
            marginTop: 0,
            marginBottom: "0.75rem",
          }}
        >
          How to Order
        </h2>
        <p style={{ color: "#3e1c1c", margin: "0.5rem 0" }}>
          DM us on Instagram or WhatsApp your box selection at least 24 hours in
          advance.
        </p>
        <p style={{ color: "#6b5b53", fontSize: "0.9rem", margin: 0 }}>
          Freshly baked to order in Karachi · Cash on Delivery & Bank Transfer
        </p>
      </div>
    </section>
  );
}

export default OrderInfo;