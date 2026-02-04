import React from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { Product } from "../types";
import { formatCurrency } from "../utils/format";
import { useCart } from "../context/CartContext";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // If it has variants, we prefer the user to go to details, but for quick add we take default
    const defaultVariant = product.variants ? product.variants[0] : undefined;
    addToCart(product, 1, defaultVariant);
  };

  // Determine display price
  const displayPrice = product.variants
    ? product.variants[0].priceModifier
    : product.price;

  return (
    <Link
      to={`/product/${product.id}`}
      className="block bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow relative"
    >
      {(product.isNew || product.isPromo) && (
        <div
          className={`absolute top-2 left-2 px-2 py-0.5 text-[10px] font-bold uppercase rounded text-white ${
            product.isPromo ? "bg-red-500" : "bg-blue-500"
          }`}
        >
          {product.isPromo ? "Promo" : "Nuevo"}
        </div>
      )}

      <div className="aspect-square w-full bg-gray-100 relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="p-3">
        <p className="text-xs text-gray-500 mb-1">{product.category}</p>
        <h3 className="text-sm font-semibold text-gray-900 leading-tight line-clamp-2 min-h-[2.5em]">
          {product.name}
        </h3>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-primary">
            {formatCurrency(displayPrice)}
          </span>
          <button
            onClick={handleQuickAdd}
            className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
          >
            <Plus size={18} />
          </button>
        </div>
      </div>
    </Link>
  );
};
