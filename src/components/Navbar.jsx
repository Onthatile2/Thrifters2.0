import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../store/context";
import { logout } from "../store/action";

export default function Navbar() {
  const { state, dispatch } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark nav-gradient sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          <span role="img" aria-label="shopping-bags" className="me-1">🛍️</span>
          <span className="brand-accent">Thrifters</span>
        </Link>
        <div className="navbar-nav ms-auto align-items-center">
          <Link className="nav-link px-3" to="/">Home</Link>
          <Link className="nav-link px-3 d-flex align-items-center" to="/cart">
            <span role="img" aria-label="trolley" className="me-1">🛒</span>
            Cart
            <span className="cart-pill ms-2">
              {state.cart.reduce((sum, i) => sum + (i.quantity || 1), 0)}
            </span>
          </Link>
          {state.user ? (
            <button onClick={handleLogout} className="btn btn-sm btn-light ms-3">
              Logout ({state.user.username})
            </button>
          ) : (
            <>
              <Link className="nav-link px-3" to="/login">Login</Link>
              <Link className="nav-link px-3" to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
