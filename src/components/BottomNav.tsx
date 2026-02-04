import React from "react";
import { NavLink } from "react-router-dom";
import { Home, Grid, ShoppingCart, MessageCircle } from "lucide-react";
import { useCart } from "../context/CartContext";
import { STORE_INFO } from "../constants";
import { generateWhatsAppLink } from "../utils/format";

export const BottomNav: React.FC = () => {
  const { totalItems } = useCart();

  const navItemClass = ({ isActive }: { isActive: boolean }) =>
    `flex flex-col items-center justify-center w-full h-full text-xs font-medium transition-colors ${
      isActive ? "text-primary" : "text-gray-500 hover:text-gray-700"
    }`;

  const handleWhatsAppClick = () => {
    const link = generateWhatsAppLink(
      STORE_INFO.phone,
      "Hola! Tengo una consulta sobre..."
    );
    window.open(link, "_blank");
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 z-50 flex items-center justify-around pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      <NavLink to="/" className={navItemClass}>
        <Home size={24} className="mb-1" />
        Inicio
      </NavLink>
      <NavLink to="/categories" className={navItemClass}>
        <Grid size={24} className="mb-1" />
        Categorías
      </NavLink>
      <NavLink to="/cart" className={navItemClass}>
        <div className="relative">
          <ShoppingCart size={24} className="mb-1" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[16px] text-center">
              {totalItems}
            </span>
          )}
        </div>
        Carrito
      </NavLink>
      <button
        onClick={handleWhatsAppClick}
        className="flex flex-col items-center justify-center w-full h-full text-xs font-medium text-gray-500 hover:text-green-600 transition-colors"
      >
        <MessageCircle size={24} className="mb-1 text-green-500" />
        WhatsApp
      </button>
    </nav>
  );
};
