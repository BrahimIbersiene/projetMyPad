import React, { useState, useEffect } from 'react';
import { getProducts } from '../data/products';
import { getCards } from '../data/cards';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [cards, setCards] = useState([]);

  useEffect(() => {
    setProducts(getProducts());
    setCards(getCards());
  }, []);

  return (
    <div className="home">
      {/* Section Livres */}
      <div className="section-header">
        <h2>Nos Modèles de Livres</h2>
        <p>Découvrez notre collection de modèles de livres professionnels</p>
      </div>
      {products.length === 0 ? (
        <div className="empty-state">
          <p>Aucun livre disponible pour le moment.</p>
        </div>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} type="product" />
          ))}
        </div>
      )}

      {/* Section Cartes */}
      <div className="section-header" style={{ marginTop: '4rem' }}>
        <h2>Cartes de Visite & Cartes d'Invitation</h2>
        <p>Personnalisez vos cartes de visite et cartes d'invitation selon vos besoins</p>
      </div>
      {cards.length === 0 ? (
        <div className="empty-state">
          <p>Aucune carte disponible pour le moment.</p>
        </div>
      ) : (
        <div className="products-grid">
          {cards.map((card) => (
            <ProductCard key={card.id} product={card} type="card" />
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;

