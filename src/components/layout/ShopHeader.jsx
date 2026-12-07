function ShopHeader({ cartCount = 0 }) {
  return (
    <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div>
        <h1>Noor's Bake Box</h1>
        <p>Freshly baked treats delivered to your door</p>
      </div>
      <div>
        <strong>Cart ({cartCount})</strong>
      </div>
    </header>
  );
}

export default ShopHeader;