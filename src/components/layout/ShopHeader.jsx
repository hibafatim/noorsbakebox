function ShopHeader() {
  return (
    <header
      style={{
        backgroundColor: "#6e1b1b",
        color: "#fff8f0",
        padding: "1.1rem 2.5rem",
        borderBottom: "3px solid #d4a359",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "1rem",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.9rem" }}>
        <div
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "50%",
            backgroundColor: "#fff8f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.35rem",
          }}
        >
          🥐
        </div>
        <div>
          <h1
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "1.6rem",
              margin: 0,
              letterSpacing: "0.5px",
            }}
          >
            Bake Box
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: "0.7rem",
              letterSpacing: "1.5px",
              color: "#f3d5a5",
            }}
          >
            FRESHLY BAKED DAILY
          </p>
        </div>
      </div>

      <nav style={{ display: "flex", gap: "1.75rem", fontSize: "0.95rem", fontWeight: "600" }}>
        <a href="#menu" style={{ color: "#fff8f0", textDecoration: "none" }}>
          Menu
        </a>
        <a href="#reviews" style={{ color: "#fff8f0", textDecoration: "none" }}>
          Reviews
        </a>
        <a href="#order" style={{ color: "#fff8f0", textDecoration: "none" }}>
          Order
        </a>
        <a href="#contact" style={{ color: "#fff8f0", textDecoration: "none" }}>
          Contact
        </a>
      </nav>
    </header>
  );
}

export default ShopHeader;