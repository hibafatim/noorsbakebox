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
  const [cartIds, setCartIds] = useState([]);
  const [search, setSearch] = useState("");

  function toggleCart(id) {
    if (cartIds.includes(id)) {
      setCartIds(cartIds.filter((itemId) => itemId !== id));
    } else {
      setCartIds([...cartIds, id]);
    }
  }

  function clearCart() {
    setCartIds([]);
  }

  const filteredProducts = products.filter((item) => {
    const label = (item.name || item.title || "").toLowerCase();
    return label.includes(search.toLowerCase());
  });

  const cartItems = products.filter((item) => cartIds.includes(item.id));

  return (
    <div className="app">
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