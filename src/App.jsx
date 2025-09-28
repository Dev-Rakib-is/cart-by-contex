import { useState } from "react";
import "./App.css";
import Productlist from "./components/productlist";
import product from "./data/productData";
import Cart from "./components/Cart";

function App() {
  const [products, setProducts] = useState(product);
  const [cart, setCart] = useState([]);

  // Add to Cart
  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((item) => item.id === product.id);

      if (exist) {
        return prev; // already in cart → do nothing
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Increase quantity
  const increase = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Decrease quantity
  const decrease = (id) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(item.quantity - 1, 1) }
          : item
      )
    );
  };

  // Remove item
  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <>
      <Productlist products={products} addToCart={addToCart} />
      <Cart
        increase={increase}
        decrease={decrease}
        removeItem={removeItem}
        cart={cart}
      />
    </>
  );
}

export default App;
