import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Orders from "./components/Orders";

function App() {
  return (
    <div className="pa4">
      <nav className="pa3 bb b--light-gray flex justify-between">
        <h2 className="f3">Site</h2>

        <div className="flex gap3">
          <Link to="/">Products</Link>
          <Link to="/orders">Orders</Link>
          <Link to="/cart">Cart</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Products />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </div>
  );
}

export default App;
