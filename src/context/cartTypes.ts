export type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

export type CartState = {
  cart: CartItem[];
};

export type Action =
  | { type: "ADD_TO_CART"; payload: CartItem }
  | { type: "REMOVE_FROM_CART"; payload: number };

export type CartContextType = {
  cart: CartItem[];
  dispatch: React.Dispatch<Action>;
  totalPrice: number;
};
