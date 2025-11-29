// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MenuPage from './MenuPage';
import CheckoutPage from './CheckoutPage';
import { CartProvider, useCart } from './CartContext';
import './App.css';

const NavBar = () => {
  const { state } = useCart();
  const cartCount = state.cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">
          Serverless<span>Eats</span>
        </Link>
      </div>
      <div className="nav-right">
        <Link to="/" className="nav-link">
          Menu
        </Link>
        <Link to="/checkout" className="nav-link">
          🛒 Cart ({cartCount})
        </Link>
      </div>
    </nav>
  );
};

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="app-root">
          <NavBar />
          <Routes>
            <Route path="/" element={<MenuPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
          </Routes>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
