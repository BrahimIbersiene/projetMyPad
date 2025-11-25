import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    updateCustomization,
    getTotalPrice,
  } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="cart">
        <h2>Votre panier</h2>
        <div className="cart-empty">
          <p>Votre panier est vide</p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Continuer les achats
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <h2>Votre panier</h2>
      <div className="cart-container">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.title} className="cart-item-image" />
              <div className="cart-item-info">
                <h3>{item.title}</h3>
                <div className="cart-item-controls">
                  <div className="quantity-controls">
                    <button
                      onClick={() =>
                        updateQuantity(item.cartItemId, item.quantity - 1)
                      }
                      className="quantity-btn"
                    >
                      -
                    </button>
                    <span className="quantity-display">{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.cartItemId, item.quantity + 1)
                      }
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.cartItemId)}
                    className="remove-btn"
                  >
                    Supprimer
                  </button>
                </div>
                <div className="customization-group">
                  <label htmlFor={`custom-${item.cartItemId}`}>
                    Personnalisation (optionnel)
                  </label>
                  <textarea
                    id={`custom-${item.cartItemId}`}
                    placeholder="Ajoutez un texte, un nom ou des instructions spécifiques"
                    value={item.customization || ''}
                    onChange={(e) =>
                      updateCustomization(item.cartItemId, e.target.value)
                    }
                  />
                </div>
              </div>
              <div className="cart-item-price">
                {(item.price * item.quantity).toLocaleString('fr-DZ')} DZD
              </div>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <h3>Résumé de la commande</h3>
          <div className="summary-row">
            <span>Sous-total :</span>
            <span>{getTotalPrice().toLocaleString('fr-DZ')} DZD</span>
          </div>
          <div className="summary-total">
            <span>Total :</span>
            <span>{getTotalPrice().toLocaleString('fr-DZ')} DZD</span>
          </div>
          <button
            onClick={() => navigate('/checkout')}
            className="btn-checkout"
          >
            Passer la commande
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;

