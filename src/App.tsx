import "./App.css";
import Cart from "./components/Cart";
import Products from "./components/Products";
import { CartProvider } from "./context/CartContext";

function App() {
  return (
    <>
      <h1>Shopping cart</h1>
      <CartProvider>
        <Cart />
        <Products />
      </CartProvider>
    </>
  );
}

export default App;
