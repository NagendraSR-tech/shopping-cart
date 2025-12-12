import { useCart } from "../context/CartContext";
import type { CartItem } from "../context/cartTypes";

export default function Cart() {
  const { cart, dispatch, totalPrice } = useCart();

  return (
    <div>
      <h2>Cart</h2>

      {cart.length === 0 && <p>No items added.</p>}

      {cart.map((item: CartItem) => {
        const { id, name, quantity, price } = item;
        return (
          <div key={id}>
            {name} — {quantity} × ₹{price}
            <button
              style={{ marginLeft: "10px" }}
              onClick={() =>
                dispatch({ type: "REMOVE_FROM_CART", payload: item.id })
              }
            >
              Remove
            </button>
          </div>
        );
      })}

      <h3>Total: ₹{totalPrice}</h3>
    </div>
  );
}
