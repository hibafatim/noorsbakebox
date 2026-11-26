import ProductCard from "./ProductCard";
import { products } from "../../data/products.js";

function ProductSection() {
  return (
    <section
      id="menu"
      style={{
        maxWidth: "1100px",
        margin: "3rem auto",
        padding: "0 2rem",
      }}
    >
      <h2
        style={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontSize: "1.85rem",
          color: "#4a1212",
          marginBottom: "0.4rem",
          textAlign: "center",
        }}
      >
        Our Signature Bakes
      </h2>
      <p
        style={{
          textAlign: "center",
          color: "#7a665e",
          marginBottom: "2rem",
          fontSize: "0.95rem",
        }}
      >
        Handcrafted in small batches every morning
      </p>

      <div
        style={{
          display: "flex",
          gap: "1.5rem",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            inStock={product.inStock}
            left={product.left}
          />
        ))}
      </div>
    </section>
  );
}

export default ProductSection;