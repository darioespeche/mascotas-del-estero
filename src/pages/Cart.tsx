import React from "react";
import { Link } from "react-router-dom";
import { Trash2, MessageCircle, ArrowRight, Store } from "lucide-react";
import { useCart } from "../context/CartContext";
import { formatCurrency, generateWhatsAppLink } from "../utils/format";
import { STORE_INFO } from "../constants";

export const Cart: React.FC = () => {
  const { items, removeFromCart, totalPrice, totalItems } = useCart();

  const createWhatsAppOrder = () => {
    let message = `Hola! 👋 Me gustaría realizar el siguiente pedido:\n\n`;

    items.forEach((item) => {
      const variantInfo = item.selectedVariant
        ? ` (${item.selectedVariant.name})`
        : "";
      const itemPrice = item.selectedVariant
        ? item.selectedVariant.priceModifier
        : item.product.price;
      const subtotal = itemPrice * item.quantity;
      message += `▪️ ${item.product.name}${variantInfo}\n   x${
        item.quantity
      } - ${formatCurrency(subtotal)}\n`;
    });

    message += `\n*Total Estimado: ${formatCurrency(totalPrice)}*`;
    message += `\n\n¿Tienen stock disponible?`;
    message += `\nQuisiera consultar por envío a domicilio 🛵 / retiro en local 🏪.`;

    return generateWhatsAppLink(STORE_INFO.phone, message);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-gray-100 p-6 rounded-full mb-6">
          <Store size={48} className="text-gray-400" />
        </div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">
          Tu pedido está vacío
        </h2>
        <p className="text-gray-500 mb-8">
          ¡Explorá nuestro catálogo y encontrá lo mejor para tu mascota!
        </p>
        <Link
          to="/categories"
          className="bg-primary text-white px-8 py-3 rounded-xl font-bold shadow-md hover:bg-primary/90 transition-colors"
        >
          Ver Productos
        </Link>
      </div>
    );
  }

  return (
    <div className="pb-32 pt-6 px-4 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Mi Pedido</h1>

      <div className="space-y-4 mb-8">
        {items.map((item, index) => {
          const price = item.selectedVariant
            ? item.selectedVariant.priceModifier
            : item.product.price;
          const variantKey = item.selectedVariant?.name || "default";

          return (
            <div
              key={`${item.product.id}-${variantKey}-${index}`}
              className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4"
            >
              <img
                src={item.product.image}
                alt={item.product.name}
                className="w-20 h-20 object-cover rounded-lg bg-gray-100"
              />
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800 line-clamp-1">
                      {item.product.name}
                    </h3>
                    {item.selectedVariant && (
                      <p className="text-xs text-gray-500">
                        {item.product.variantLabel}: {item.selectedVariant.name}
                      </p>
                    )}
                  </div>
                  <button
                    onClick={() =>
                      removeFromCart(
                        item.product.id,
                        item.selectedVariant?.name
                      )
                    }
                    className="text-gray-400 hover:text-red-500 p-1"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="flex justify-between items-end mt-2">
                  <span className="text-sm text-gray-500">
                    x{item.quantity}
                  </span>
                  <span className="font-bold text-primary">
                    {formatCurrency(price * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Footer */}
      <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] z-40">
        <div className="flex justify-between items-center mb-4 text-sm">
          <span className="text-gray-500">{totalItems} productos</span>
          <div className="text-right">
            <p className="text-gray-500 text-xs">Total Estimado</p>
            <p className="text-xl font-bold text-gray-900">
              {formatCurrency(totalPrice)}
            </p>
          </div>
        </div>

        <a
          href={createWhatsAppOrder()}
          target="_blank"
          rel="noreferrer"
          className="w-full bg-green-500 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg hover:bg-green-600 transition-colors"
        >
          <MessageCircle size={20} />
          Enviar Pedido por WhatsApp
          <ArrowRight size={18} className="opacity-70" />
        </a>
      </div>
    </div>
  );
};
