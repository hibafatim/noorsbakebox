import ContactInfo from "./ContactInfo";
import StallInfo from "./StallInfo";

function Footer() {
  return (
    <footer
      id="contact"
      style={{
        backgroundColor: "#4a1212",
        color: "#fff8f0",
        padding: "2.5rem 2rem",
        marginTop: "4rem",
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
        }}
      >
        <StallInfo />
        <ContactInfo />
      </div>
    </footer>
  );
}

export default Footer;