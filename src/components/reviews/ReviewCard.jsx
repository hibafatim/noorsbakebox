function ReviewCard({ name, comment }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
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
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.85rem",
          marginBottom: "0.9rem",
        }}
      >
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
          {initials}
        </div>
        <div>
          <div style={{ fontWeight: "bold", color: "#3e1c1c" }}>{name}</div>
          <div style={{ color: "#d4a359", fontSize: "0.9rem" }}>★★★★★</div>
        </div>
      </div>
      <p
        style={{
          color: "#6b5b53",
          fontSize: "0.92rem",
          lineHeight: "1.55",
          margin: 0,
        }}
      >
        "{comment}"
      </p>
    </div>
  );
}

export default ReviewCard;