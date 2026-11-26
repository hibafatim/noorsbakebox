function ProductCard({ name, price, inStock, left }) {
  return (
    <div
      style={{
        backgroundColor: "#ffffff",
        borderRadius: "14px",
        padding: "1.5rem",
        border: "1px solid #f0e2d8",
        boxShadow: "0 4px 12px rgba(62, 12, 12, 0.06)",
        flex: "1",
        minWidth: "240px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <div style={{ minHeight: "30px", marginBottom: "0.5rem" }}>
          {!inStock && (
            <span
              style={{
                display: "inline-block",
                backgroundColor: "#e5e7eb",
                color: "#374151",
                fontSize: "0.75rem",
                fontWeight: "600",
                padding: "0.25rem 0.75rem",
                borderRadius: "999px",
                letterSpacing: "0.4px",
              }}
            >
              Sold out
            </span>
          )}

          {inStock && left < 5 && (
            <span
              style={{
                display: "inline-block",
                backgroundColor: "#fef3c7",
                color: "#92400e",
                fontSize: "0.75rem",
                fontWeight: "600",
                padding: "0.25rem 0.75rem",
                borderRadius: "999px",
                letterSpacing: "0.4px",
              }}
            >
              Only {left} left!
            </span>
          )}
        </div>

        <h3 style={{ fontSize: "1.25rem", color: "#3e1c1c", marginBottom: "0.5rem" }}>
          {name}
        </h3>
        <div
          style={{
            fontSize: "1.15rem",
            fontWeight: "bold",
            color: "#7a1c1c",
            marginBottom: "1.25rem",
          }}
        >
          Rs. {price}
        </div>
      </div>

      {inStock ? (
        <button
          style={{
            backgroundColor: "#6e1b1b",
            color: "#fff8f0",
            border: "none",
            borderRadius: "8px",
            padding: "0.65rem 1rem",
            fontWeight: "600",
            cursor: "pointer",
            width: "100%",
          }}
        >
          Add to box
        </button>
      ) : (
        <button
          disabled
          style={{
            backgroundColor: "#e5e7eb",
            color: "#6b7280",
            border: "none",
            borderRadius: "8px",
            padding: "0.65rem 1rem",
            fontWeight: "600",
            cursor: "not-allowed",
            width: "100%",
          }}
        >
          Unavailable
        </button>
      )}
    </div>
  );
}

export default ProductCard;