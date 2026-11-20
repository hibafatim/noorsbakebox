import Avatar from "../common/Avatar";
import Rating from "../common/Rating";

function ReviewCard({ initials, bgColor, name, comment }) {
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
          gap: "0.9rem",
          marginBottom: "0.9rem",
        }}
      >
        <Avatar initials={initials} bgColor={bgColor} />
        <div>
          <h3 style={{ fontSize: "1.05rem", color: "#3e1c1c", margin: 0 }}>
            {name}
          </h3>
          <Rating />
        </div>
      </div>
      <p
        style={{
          fontSize: "0.92rem",
          color: "#6b5b53",
          lineHeight: "1.6",
          margin: 0,
        }}
      >
        "{comment}"
      </p>
    </div>
  );
}

export default ReviewCard;