import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ChevronLeft, Minus, Plus, Share2, MessageCircle } from "lucide-react";
import { PRODUCTS, STORE_INFO } from "../constants";
import { formatCurrency, generateWhatsAppLink } from "../utils/format";
import { useCart } from "../context/CartContext";
import { ProductVariant } from "../types";

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const product = PRODUCTS.find((p) => p.id === id);

  // State for quantity and selected variant
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<
    ProductVariant | undefined
  >(product?.variants ? product.variants[0] : undefined);

  if (!product) {
    return <div className="p-8 text-center">Producto no encontrado</div>;
  }

  const currentPrice = selectedVariant
    ? selectedVariant.priceModifier
    : product.price;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedVariant);
    navigate("/cart");
  };

  const handleDirectWhatsApp = () => {
    const variantText = selectedVariant
      ? ` (${product.variantLabel}: ${selectedVariant.name})`
      : "";
    const text = `Hola! Me interesa: *${product.name}*${variantText} x ${quantity}. ¿Tienen stock?`;
    window.open(generateWhatsAppLink(STORE_INFO.phone, text), "_blank");
  };

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center shadow-sm"
        >
          <ChevronLeft size={24} className="text-gray-800" />
        </button>
        <button className="w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center shadow-sm">
          <Share2 size={20} className="text-gray-800" />
        </button>
      </div>

      {/* Image */}
      <div className="w-full aspect-square bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="px-6 -mt-6 relative bg-white rounded-t-[2rem] pt-8 shadow-inner">
        <div className="mb-2">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider bg-primary/10 px-2 py-1 rounded">
            {product.category}
          </span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {product.name}
        </h1>
        <p className="text-3xl font-bold text-primary mb-6">
          {formatCurrency(currentPrice)}
        </p>

        {/* Variants */}
        {product.variants && (
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-500 mb-2">
              Seleccionar {product.variantLabel}:
            </p>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((v) => (
                <button
                  key={v.name}
                  onClick={() => setSelectedVariant(v)}
                  className={`px-4 py-2 rounded-lg text-sm border font-medium transition-all ${
                    selectedVariant?.name === v.name
                      ? "border-primary bg-primary/5 text-primary ring-1 ring-primary"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  {v.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mb-8">
          <p className="text-gray-600 leading-relaxed">{product.description}</p>
        </div>

        {/* Quantity */}
        <div className="flex items-center gap-4 mb-8">
          <span className="text-sm font-medium text-gray-500">Cantidad:</span>
          <div className="flex items-center gap-4 border border-gray-200 rounded-xl px-2 py-1">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-dark"
            >
              <Minus size={18} />
            </button>
            <span className="text-lg font-bold w-4 text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-dark"
            >
              <Plus size={18} />
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-[1fr,3fr] gap-3">
          <button
            onClick={handleDirectWhatsApp}
            className="flex flex-col items-center justify-center border border-green-500 text-green-600 rounded-xl hover:bg-green-50"
          >
            <MessageCircle size={24} />
          </button>
          <button
            onClick={handleAddToCart}
            className="bg-dark text-white font-bold py-4 rounded-xl shadow-lg shadow-gray-300 active:scale-95 transition-transform"
          >
            Agregar al Pedido
          </button>
        </div>
      </div>
    </div>
  );
};
