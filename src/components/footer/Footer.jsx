import ContactInfo from "../../ContactInfo";
import StallInfo from "../../StallInfo";

function Footer() {
  return (
    <footer
      id="contact"
      style={{
        backgroundColor: "#1f1717",
        color: "#fff8f0",
        padding: "3rem 2rem 1.75rem",
        marginTop: "4rem",
        borderTop: "3px solid #7a1c1c",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "2rem",
          paddingBottom: "2rem",
          borderBottom: "1px solid #382b2b",
        }}
      >
        <div style={{ maxWidth: "300px" }}>
          <div
            style={{
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontSize: "1.45rem",
              fontWeight: "bold",
              color: "#fff8f0",
              marginBottom: "0.6rem",
            }}
          >
            Bake Box
          </div>
          <p style={{ color: "#b8aba2", fontSize: "0.88rem", lineHeight: "1.6" }}>
            Small-batch artisanal brownies, traditional nankhatai, and warm cinnamon rolls baked fresh every morning.
          </p>
        </div>

        <ContactInfo />
        <StallInfo />
      </div>

      <div
        style={{
          textAlign: "center",
          color: "#8c7f77",
          fontSize: "0.82rem",
          marginTop: "1.5rem",
        }}
      >
        © 2026 Bake Box. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;