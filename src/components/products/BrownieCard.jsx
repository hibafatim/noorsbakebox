import Badge from "../common/Badge";

function BrownieCard() {
  const price = 350;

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
      <Badge text="Bestseller" />
      <h3 style={{ fontSize: "1.25rem", color: "#3e1c1c", marginBottom: "0.5rem" }}>
        Fudge Brownie
      </h3>
      <p style={{ fontSize: "0.9rem", color: "#6b5b53", marginBottom: "1rem", lineHeight: "1.5" }}>
        Rich dark chocolate brownie with a crackly top and gooey center.
      </p>
      <div style={{ fontSize: "1.15rem", fontWeight: "bold", color: "#7a1c1c" }}>
        Rs. {price}
      </div>
    </div>
  );
}

export default BrownieCard;