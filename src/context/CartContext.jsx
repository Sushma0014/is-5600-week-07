import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  // Fetch products from backend
  useEffect(() => {
    fetch("https://orange-goldfish-q75x665xqr44c9665-3001.app.github.dev/products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("Error fetching products:", err));
  }, []);

  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
  };

  const placeOrder = () => {
    fetch("https://orange-goldfish-q75x665xqr44c9665-3001.app.github.dev/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(cart),
    })
      .then(res => res.json())
      .then(data => setOrders(prev => [...prev, data]))
      .catch(err => console.error("Error placing order:", err));

    setCart([]);
  };

  return (
    <CartContext.Provider value={{ products, cart, orders, addToCart, placeOrder }}>
      {children}
    </CartContext.Provider>
  );
};
