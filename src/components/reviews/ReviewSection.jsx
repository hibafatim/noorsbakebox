function ReviewSection() {
  return (
    <section
      id="reviews"
      style={{
        maxWidth: "1100px",
        margin: "3.5rem auto",
        padding: "0 2rem",
      }}
    >
      <h2
        style={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: "1.85rem",
          color: "#4a1212",
          marginBottom: "0.4rem",
          textAlign: "center",
        }}
      >
        What Our Customers Say
      </h2>
      <p
        style={{
          textAlign: "center",
          color: "#7a665e",
          marginBottom: "2rem",
          fontSize: "0.95rem",
        }}
      >
        Sweet words from our regular visitors
      </p>

      <div
        style={{
          display: "flex",
          gap: "1.5rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "14px",
            padding: "1.5rem",
            border: "1px solid #f0e2d8",
            boxShadow: "0 4px 12px rgba(62, 12, 12, 0.06)",
            flex: "1",
            minWidth: "280px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginBottom: "0.9rem" }}>
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "50%",
                backgroundColor: "#6e1b1b",
                color: "#fff8f0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                fontSize: "0.95rem",
              }}
            >
              AK
            </div>
            <div>
              <div style={{ fontWeight: "bold", color: "#3e1c1c" }}>Ayesha Khan</div>
              <div style={{ color: "#d4a359", fontSize: "0.9rem" }}>★★★★★</div>
            </div>
          </div>
          <p style={{ color: "#6b5b53", fontSize: "0.92rem", lineHeight: "1.55", margin: 0 }}>
            "The fudge brownies are unreal! Warm, rich, and not overly sweet. Ordered a box for family tea and everyone loved them."
          </p>
        </div>

        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "14px",
            padding: "1.5rem",
            border: "1px solid #f0e2d8",
            boxShadow: "0 4px 12px rgba(62, 12, 12, 0.06)",
            flex: "1",
            minWidth: "280px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.85rem", marginBottom: "0.9rem" }}>
            <div
              style={{
                width: "42px",
                height: "42px",
                borderRadius: "50%",
                backgroundColor: "#9c4a1a",
                color: "#fff8f0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                fontSize: "0.95rem",
              }}
            >
              ZR
            </div>
            <div>
              <div style={{ fontWeight: "bold", color: "#3e1c1c" }}>Zainab Raza</div>
              <div style={{ color: "#d4a359", fontSize: "0.9rem" }}>★★★★★</div>
            </div>
          </div>
          <p style={{ color: "#6b5b53", fontSize: "0.92rem", lineHeight: "1.55", margin: 0 }}>
            "Classic nankhatai tastes just like homemade bakery biscuits. Fresh, crumbly, and packed with cardamom aroma."
          </p>
        </div>
      </div>
    </section>
  );
}

export default ReviewSection;