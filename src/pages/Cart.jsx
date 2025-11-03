import React from "react";
import { useStore } from "../store/context";
import { removeFromCart, addToCart } from "../store/action";

export default function Cart() {
  const { state, dispatch } = useStore();
  const total = state.cart.reduce((sum, p) => sum + p.price * (p.quantity || 1), 0);

  return (
    <div>
      <h2 className="text-center mb-4">Your Cart 🛍️</h2>
      {state.cart.length === 0 ? (
        <p className="text-center">Cart is empty.</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {state.cart.map((item) => (
              <li
                key={item.id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <span>
                  {item.title} {item.quantity ? `x${item.quantity}` : ""}
                </span>
                <div className="btn-group btn-group-sm" role="group">
                  <button
                    className="btn btn-qty"
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    -
                  </button>
                  <button
                    className="btn btn-qty"
                    onClick={() => dispatch(addToCart(item))}
                  >
                    +
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <h4>Total: R{total.toFixed(2)}</h4>
        </>
      )}
    </div>
  );
}
