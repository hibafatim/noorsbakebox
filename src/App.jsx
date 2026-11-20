import ShopHeader from "./components/header/ShopHeader";
import ProductSection from "./components/order/ProductSection";
import ReviewSection from "./components/reviews/ReviewSection";
import OrderInfo from "./components/order/OrderInfo";
import Footer from "./components/footer/Footer";

function App() {
  return (
    <div>
      <ShopHeader />
      <ProductSection />
      <ReviewSection />
      <OrderInfo />
      <Footer />
    </div>
  );
}

export default App;