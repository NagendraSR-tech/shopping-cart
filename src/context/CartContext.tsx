import React, { createContext, useContext, useReducer } from "react";
import type { CartContextType } from "./cartTypes";
import { cartReducer } from "./CartReducer";

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, { cart: [] });

  const totalPrice = state.cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider value={{ ...state, dispatch, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};

// export const useCart = () => useContext(CartContext);
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside a CartProvider");
  }
  return context;
};
