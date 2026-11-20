function Logo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
      <span
        style={{
          backgroundColor: "#fdf3e7",
          color: "#7a1c1c",
          width: "38px",
          height: "38px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.2rem",
          boxShadow: "0 2px 6px rgba(0, 0, 0, 0.2)",
        }}
      >
        🥐
      </span>
      <div>
        <div
          style={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: "1.55rem",
            fontWeight: "bold",
            letterSpacing: "0.6px",
            color: "#fff8f0",
            lineHeight: "1.1",
          }}
        >
          Bake Box
        </div>
        <div
          style={{
            fontSize: "0.68rem",
            letterSpacing: "1.8px",
            textTransform: "uppercase",
            color: "#f5cba7",
            marginTop: "2px",
          }}
        >
          Freshly Baked Daily
        </div>
      </div>
    </div>
  );
}

export default Logo;