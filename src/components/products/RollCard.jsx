function RollCard() {
  const price = 300;

  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        borderRadius: "14px",
        padding: "1.5rem",
        border: "1px solid #f0e2d8",
        boxShadow: "0 4px 12px rgba(62, 12, 12, 0.06)",
        flex: "1",
        minWidth: "250px",
      }}
    >
      <span
        style={{
          display: "inline-block",
          backgroundColor: "#e6f4ea",
          color: "#1e6b34",
          fontSize: "0.75rem",
          fontWeight: "600",
          padding: "0.25rem 0.75rem",
          borderRadius: "999px",
          letterSpacing: "0.4px",
          marginBottom: "0.75rem",
        }}
      >
        Chef's Special
      </span>
      <h3 style={{ fontSize: "1.25rem", color: "#3e1c1c", marginBottom: "0.5rem" }}>
        Cinnamon Roll
      </h3>
      <p style={{ fontSize: "0.9rem", color: "#6b5b53", marginBottom: "1rem", lineHeight: "1.5" }}>
        Soft brioche swirl layered with brown sugar, cinnamon, and vanilla glaze.
      </p>
      <div style={{ fontSize: "1.15rem", fontWeight: "bold", color: "#7a1c1c" }}>
        Rs. {price}
      </div>
    </div>
  );
}

export default RollCard;