import React from "react";
import { Link } from "react-router-dom";
import { MessageCircle, ShoppingCart } from "lucide-react";
import { STORE_INFO } from "../constants";
import { useCart } from "../context/CartContext";
import logo from "../assets/logo.png";

export const TopNav: React.FC = () => {
  const { totalItems } = useCart();
  // Mensaje simple para WhatsApp (después lo mejoramos)
  const waText = encodeURIComponent("Hola! Quisiera hacer un pedido.");
  const waLink = `https://wa.me/${STORE_INFO.phone.replace(
    /\D/g,
    ""
  )}?text=${waText}`;

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
      <div className="max-w-md mx-auto px-4 py-3 flex items-center gap-3">
        <Link to="/" className="flex items-center gap-3 mx-auto">
          <img
            src={logo}
            alt="Mascotas del Estero"
            className="w-24 h-24 object-contain mx-auto"
          />
          <div className="leading-tight text-center">
            <div className="font-extrabold text-lg text-gray-900">
              Mascotas del Estero
            </div>
            <div className="text-sm text-gray-500">Pet Shop • Centro</div>
          </div>
        </Link>

        <div className="ml-auto flex items-center gap-3">
          <Link
            to="/cart"
            className="relative p-2 rounded-full hover:bg-gray-50"
            aria-label="Carrito"
          >
            <ShoppingCart size={22} className="text-gray-800" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 text-[10px] px-1.5 py-0.5 rounded-full bg-primary text-white">
                {totalItems}
              </span>
            )}
          </Link>

          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full hover:bg-gray-50"
            aria-label="WhatsApp"
          >
            <MessageCircle size={22} className="text-green-600" />
          </a>
        </div>
      </div>
    </header>
  );
};
