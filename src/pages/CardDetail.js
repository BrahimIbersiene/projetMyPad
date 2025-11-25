import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCards } from '../data/cards';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

const CardDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [card, setCard] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [customization, setCustomization] = useState('');

  useEffect(() => {
    const cards = getCards();
    const foundCard = cards.find((c) => c.id === parseInt(id));
    setCard(foundCard);
  }, [id]);

  if (!card) {
    return (
      <div className="product-detail">
        <div className="not-found">
          <h2>Carte non trouvée</h2>
          <button onClick={() => navigate('/')} className="btn-primary">
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({ ...card, customization });
    }
    navigate('/cart');
  };

  return (
    <div className="product-detail">
      <button onClick={() => navigate(-1)} className="back-button">
        ← Retour
      </button>
      <div className="product-detail-container">
        <div className="product-detail-image">
          <img src={card.image} alt={card.title} />
        </div>
        <div className="product-detail-info">
          <h1>{card.title}</h1>
          <p className="product-description">{card.description}</p>
          <div className="product-price-large">
            {card.price.toLocaleString('fr-DZ')} DZD
          </div>
          <div className="quantity-selector">
            <label htmlFor="quantity">Quantité :</label>
            <div className="quantity-controls">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="quantity-btn"
              >
                -
              </button>
              <input
                type="number"
                id="quantity"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                className="quantity-input"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="quantity-btn"
              >
                +
              </button>
            </div>
          </div>
          <div className="customization-section">
            <label htmlFor="customization">Personnalisation (optionnel) :</label>
            <textarea
              id="customization"
              placeholder="Ajoutez un nom, un texte, une dédicace ou des instructions spécifiques pour votre carte"
              value={customization}
              onChange={(e) => setCustomization(e.target.value)}
            />
            <p className="customization-hint">
              Le texte sera appliqué à toutes les cartes ajoutées au panier.
            </p>
          </div>
          <button onClick={handleAddToCart} className="btn-add-to-cart">
            Ajouter au panier
          </button>
        </div>
      </div>
    </div>
  );
};

export default CardDetail;

