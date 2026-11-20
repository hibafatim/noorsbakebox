function Avatar({ initials = "A", bgColor = "#7a1c1c" }) {
  return (
    <div
      style={{
        width: "46px",
        height: "46px",
        borderRadius: "50%",
        backgroundColor: bgColor,
        color: "#fff8f0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
        fontSize: "1.05rem",
        flexShrink: 0,
        boxShadow: "0 2px 6px rgba(62, 12, 12, 0.15)",
      }}
    >
      {initials}
    </div>
  );
}

export default Avatar;