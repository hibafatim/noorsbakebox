import Logo from "../../logo";
import NavLinks from "../../NavLinks";

function ShopHeader() {
  return (
    <header
      style={{
        background: "linear-gradient(135deg, #6e1616 0%, #8b2222 100%)",
        color: "#fff8f0",
        padding: "1rem 3rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "3px solid #d4a373",
        boxShadow: "0 4px 14px rgba(62, 12, 12, 0.18)",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <Logo />
      <NavLinks />
    </header>
  );
}

export default ShopHeader;