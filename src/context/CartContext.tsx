import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { CartItem, Product, ProductVariant } from "../types";

interface CartContextType {
  items: CartItem[];
  addToCart: (
    product: Product,
    quantity: number,
    variant?: ProductVariant
  ) => void;
  removeFromCart: (productId: string, variantName?: string) => void;
  clearCart: () => void;
  totalPrice: number;
  totalItems: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from local storage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("mascotas_estero_cart");
    if (savedCart) {
      try {
        setItems(JSON.parse(savedCart));
      } catch (e) {
        console.error("Error loading cart", e);
      }
    }
  }, []);

  // Save cart to local storage on change
  useEffect(() => {
    localStorage.setItem("mascotas_estero_cart", JSON.stringify(items));
  }, [items]);

  const addToCart = (
    product: Product,
    quantity: number,
    variant?: ProductVariant
  ) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedVariant?.name === variant?.name
      );

      if (existingIndex >= 0) {
        const newItems = [...prev];
        newItems[existingIndex].quantity += quantity;
        return newItems;
      } else {
        return [...prev, { product, quantity, selectedVariant: variant }];
      }
    });
  };

  const removeFromCart = (productId: string, variantName?: string) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.id === productId &&
            item.selectedVariant?.name === variantName
          )
      )
    );
  };

  const clearCart = () => setItems([]);

  const totalPrice = items.reduce((acc, item) => {
    const price = item.selectedVariant
      ? item.selectedVariant.priceModifier
      : item.product.price;
    return acc + price * item.quantity;
  }, 0);

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        clearCart,
        totalPrice,
        totalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};
