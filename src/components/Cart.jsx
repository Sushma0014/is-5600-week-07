import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, placeOrder } = useContext(CartContext);

  return (
    <div className="pa4">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <div>
          {cart.map((item, i) => (
            <div key={i} className="ba pa2 ma2">
              <h4>{item.name}</h4>
              <p>${item.price}</p>
            </div>
          ))}

          <button
            className="pa2 mt3 bg-green white br2"
            onClick={placeOrder}
          >
            Place Order
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
