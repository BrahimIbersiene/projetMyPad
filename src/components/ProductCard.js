import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

const ProductCard = ({ product, type = 'product' }) => {
  const detailPath = type === 'card' ? `/card/${product.id}` : `/product/${product.id}`;
  
  return (
    <Link to={detailPath} className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" />
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-price">{product.price.toLocaleString('fr-DZ')} DZD</p>
      </div>
    </Link>
  );
};

export default ProductCard;

