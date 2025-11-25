import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Header.css';

const Header = () => {
  const { getTotalItems } = useCart();

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h1>MyPad</h1>
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">
            Accueil
          </Link>
          <Link to="/cart" className="nav-link cart-link">
            Panier
            {getTotalItems() > 0 && (
              <span className="cart-badge">{getTotalItems()}</span>
            )}
          </Link>
          <Link to="/admin" className="nav-link admin-link">
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;

