import type { CartState, Action } from "./cartTypes";

export function cartReducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "ADD_TO_CART": {
      const item = action.payload;
      const existing = state.cart.find((c) => c.id === item.id);

      if (existing) {
        return {
          cart: state.cart.map((c) =>
            c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
          ),
        };
      }

      return { cart: [...state.cart, { ...item, quantity: 1 }] };
    }

    case "REMOVE_FROM_CART":
      return {
        cart: state.cart.filter((item) => item.id !== action.payload),
      };

    default:
      return state;
  }
}
