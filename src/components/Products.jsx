import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Products() {
  const { products, addToCart } = useContext(CartContext);

  if (!products || products.length === 0) {
    return <h3 className="pa4">Loading products...</h3>;
  }

  return (
    <div className="pa4">
      <h2 className="f3 mb3">Available Prints</h2>

      <div className="flex flex-wrap justify-center">
        {products.map((p) => (
          <div
            key={p._id || p.id}
            className="ma3 pa3 ba br3 bw1 b--light-gray tc"
            style={{ width: "200px" }}
          >
            <img
  src={p.image || "https://via.placeholder.com/180x120"}
  alt={p.name}
  style={{ width: "180px", height: "120px", objectFit: "cover" }}
/>

            <h4 className="mt2">{p.name}</h4>
            <p className="gray">${p.price}</p>
            <button
              onClick={() => addToCart(p)}
              className="mt2 pa2 bg-light-blue white br2 pointer grow"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
