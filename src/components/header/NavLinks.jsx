import { useState } from "react";

function NavLinks() {
  const [hovered, setHovered] = useState(null);

  const links = [
    { label: "Menu", href: "#menu" },
    { label: "Reviews", href: "#reviews" },
    { label: "Order", href: "#order" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
      {links.map((link) => {
        const isHovered = hovered === link.label;
        return (
          <a
            key={link.label}
            href={link.href}
            onMouseEnter={() => setHovered(link.label)}
            onMouseLeave={() => setHovered(null)}
            style={{
              color: isHovered ? "#7a1c1c" : "#fff8f0",
              backgroundColor: isHovered ? "#f5cba7" : "transparent",
              textDecoration: "none",
              fontSize: "0.95rem",
              fontWeight: "500",
              padding: "0.45rem 1rem",
              borderRadius: "999px",
              transition: "all 0.2s ease",
              letterSpacing: "0.3px",
            }}
          >
            {link.label}
          </a>
        );
      })}
    </nav>
  );
}

export default NavLinks;