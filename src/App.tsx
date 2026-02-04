import React from "react";
import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import { BottomNav } from "./components/BottomNav";
import { TopNav } from "./components/TopNav";
import { Home } from "./pages/Home";
import { CategoryList } from "./pages/CategoryList";
import { ProductDetail } from "./pages/ProductDetail";
import { Cart } from "./pages/Cart";
import { Contact } from "./pages/Contact";

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="max-w-md mx-auto min-h-screen bg-gray-50 relative shadow-2xl">
          <TopNav />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<CategoryList />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/contact" element={<Contact />} />
            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>

          <BottomNav />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
