function Badge({ text = "Bestseller", color = "#7a1c1c", bgColor = "#fde8e8" }) {
  return (
    <span
      style={{
        display: "inline-block",
        backgroundColor: bgColor,
        color: color,
        fontSize: "0.75rem",
        fontWeight: "600",
        padding: "0.25rem 0.75rem",
        borderRadius: "999px",
        letterSpacing: "0.4px",
        marginBottom: "0.75rem",
      }}
    >
      {text}
    </span>
  );
}

export default Badge;