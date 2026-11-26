import ProductCard from "./ProductCard";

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
        <ProductCard
          badge="Bestseller"
          name="Fudge Brownie"
          price={450}
          description="Rich dark chocolate brownie with a crackly top and gooey center."
        />
        <ProductCard
          badge="Fresh Batch"
          name="Classic Nankhatai"
          price={250}
          description="Melt-in-your-mouth cardamom shortbread biscuits baked with pure desi ghee."
        />
        <ProductCard
          badge="Chef's Special"
          name="Cinnamon Roll"
          price={300}
          description="Soft brioche swirl layered with brown sugar, cinnamon, and vanilla glaze."
        />
      </div>
    </section>
  );
}

export default ProductSection;