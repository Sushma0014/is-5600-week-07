import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Orders() {
  const { orders } = useContext(CartContext);

  return (
    <div className="pa4">
      <h2>Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        orders.map((order, i) => (
          <div key={i} className="ba pa2 ma2">
            <h4>Order #{i + 1}</h4>
            <pre>{JSON.stringify(order, null, 2)}</pre>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;
