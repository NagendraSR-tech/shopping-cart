import { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
};

const Products = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const { dispatch } = useCart();

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:4200/products");
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data: Product[] = await response.json();
      setProducts(data);
      console.log(data);
    } catch (error) {
      console.error("Error in fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      <h2>Products</h2>
      <div className="product-container">
        {loading && <p>Loading products...</p>}
        {!loading && products.length === 0 && <p>No products available.</p>}

        {products.map((product) => {
          const { id, image, name, price } = product;

          return (
            <div key={id} className="products-list">
              <img src={image} alt={name} />
              <p>
                <strong>{name}</strong> — ₹{price}
              </p>
              <p>{product.description}</p>
              <button
                onClick={() =>
                  dispatch({
                    type: "ADD_TO_CART",
                    payload: { id, name, price, quantity: 1 },
                  })
                }
              >
                Add to Cart
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Products;
