import { useState } from "react";
import "./App.css";
import { products } from "./data/products";
import ShopHeader from "./components/layout/ShopHeader";
import ProductSection from "./components/products/ProductSection";
import ReviewSection from "./components/reviews/ReviewSection";
import OrderInfo from "./components/order/OrderInfo";
import CartSummary from "./components/order/CartSummary";
import Footer from "./components/layout/Footer";

function App() {
  // Stores { [productId]: quantity }, starting empty (0 for all items)
  const [cart, setCart] = useState({});
  const [search, setSearch] = useState("");

  // Set exact quantity (0 removes it from cart)
  function setItemQty(id, newQty) {
    setCart((prev) => {
      const updated = { ...prev };
      if (newQty <= 0) {
        delete updated[id];
      } else {
        updated[id] = newQty;
      }
      return updated;
    });
  }

  // Toggle between 0 and 1 when clicking Add / Remove
  function toggleCart(id) {
    setCart((prev) => {
      const updated = { ...prev };
      if (updated[id] > 0) {
        delete updated[id];
      } else {
        updated[id] = 1;
      }
      return updated;
    });
  }

  function clearCart() {
    setCart({});
  }

  const filteredProducts = products.filter((item) => {
    const label = (item.name || item.title || "").toLowerCase();
    return label.includes(search.toLowerCase());
  });

  // Total count of all added items in Header
  const totalCartItems = Object.values(cart).reduce((sum, q) => sum + q, 0);

  // Full product objects with qty > 0 for CartSummary
  const cartItems = products
    .filter((item) => (cart[item.id] || 0) > 0)
    .map((item) => ({ ...item, qty: cart[item.id] }));

  return (
    <div className="app">
      <ShopHeader cartCount={totalCartItems} />

      <ProductSection
        products={filteredProducts}
        totalCount={products.length}
        search={search}
        onSearchChange={setSearch}
        cart={cart}
        onSetQty={setItemQty}
        onToggleCart={toggleCart}
      />

      <CartSummary
        cartItems={cartItems}
        onRemove={(id) => setItemQty(id, 0)}
        onClearCart={clearCart}
      />

      <ReviewSection />
      <OrderInfo />
      <Footer />
    </div>
  );
}

export default App;