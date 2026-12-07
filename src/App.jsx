import { useState } from "react";
import { products } from "./data/products";
import ShopHeader from "./components/layout/ShopHeader";
import ProductSection from "./components/products/ProductSection";
import ReviewSection from "./components/reviews/ReviewSection";
import OrderInfo from "./components/order/OrderInfo";
import CartSummary from "./components/order/CartSummary";
import Footer from "./components/layout/Footer";

function App() {
  const [cartIds, setCartIds] = useState([]);
  const [search, setSearch] = useState("");

  // Toggle product ID in or out of the cart
  function toggleCart(id) {
    if (cartIds.includes(id)) {
      setCartIds(cartIds.filter((itemId) => itemId !== id));
    } else {
      setCartIds([...cartIds, id]);
    }
  }

  // Clear entire cart (Bonus)
  function clearCart() {
    setCartIds([]);
  }

  // Filter products by search text (checks name or title)
  const filteredProducts = products.filter((item) => {
    const label = (item.name || item.title || "").toLowerCase();
    return label.includes(search.toLowerCase());
  });

  // Match full product objects currently in cartIds
  const cartItems = products.filter((item) => cartIds.includes(item.id));

  return (
    <div>
      <ShopHeader cartCount={cartIds.length} />

      <ProductSection
        products={filteredProducts}
        totalCount={products.length}
        search={search}
        onSearchChange={setSearch}
        cartIds={cartIds}
        onToggleCart={toggleCart}
      />

      <CartSummary
        cartItems={cartItems}
        onRemove={toggleCart}
        onClearCart={clearCart}
      />

      <ReviewSection />
      <OrderInfo />
      <Footer />
    </div>
  );
}

export default App;