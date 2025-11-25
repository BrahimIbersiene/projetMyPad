import React, { useState, useEffect } from 'react';
import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from '../data/products';
import {
  getCards,
  addCard,
  updateCard,
  deleteCard,
} from '../data/cards';
import './Admin.css';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('products'); // 'products' ou 'cards'
  const [products, setProducts] = useState([]);
  const [cards, setCards] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    image: '',
    type: 'visite', // Pour les cartes uniquement
  });
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Mot de passe simple pour l'admin (à changer en production)
  const ADMIN_PASSWORD = 'admin123';

  useEffect(() => {
    if (isAuthenticated) {
      setProducts(getProducts());
      setCards(getCards());
    }
  }, [isAuthenticated]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setPassword('');
    } else {
      alert('Mot de passe incorrect');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === 'products') {
      if (editingItem) {
        updateProduct(editingItem.id, {
          ...formData,
          price: parseFloat(formData.price),
        });
      } else {
        addProduct({
          ...formData,
          price: parseFloat(formData.price),
        });
      }
      setProducts(getProducts());
    } else {
      if (editingItem) {
        updateCard(editingItem.id, {
          ...formData,
          price: parseFloat(formData.price),
        });
      } else {
        addCard({
          ...formData,
          price: parseFloat(formData.price),
        });
      }
      setCards(getCards());
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      price: '',
      image: '',
      type: 'visite',
    });
    setEditingItem(null);
    setShowForm(false);
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      description: item.description,
      price: item.price.toString(),
      image: item.image,
      type: item.type || 'visite',
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const itemType = activeTab === 'products' ? 'produit' : 'carte';
    if (window.confirm(`Êtes-vous sûr de vouloir supprimer ce ${itemType} ?`)) {
      if (activeTab === 'products') {
        deleteProduct(id);
        setProducts(getProducts());
      } else {
        deleteCard(id);
        setCards(getCards());
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-login">
        <div className="login-container">
          <h2>Accès Admin</h2>
          <form onSubmit={handleLogin} className="login-form">
            <div className="form-group">
              <label htmlFor="password">Mot de passe :</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Entrez le mot de passe"
                required
              />
            </div>
            <button type="submit" className="btn-login">
              Se connecter
            </button>
          </form>
        </div>
      </div>
    );
  }

  const currentItems = activeTab === 'products' ? products : cards;
  const itemType = activeTab === 'products' ? 'produit' : 'carte';

  return (
    <div className="admin">
      <div className="admin-header">
        <h2>Gestion des produits et cartes</h2>
        <button onClick={() => setShowForm(!showForm)} className="btn-add">
          {showForm ? 'Annuler' : `+ Ajouter un ${itemType}`}
        </button>
      </div>

      {/* Onglets */}
      <div className="admin-tabs">
        <button
          className={`tab-button ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('products');
            resetForm();
          }}
        >
          Livres
        </button>
        <button
          className={`tab-button ${activeTab === 'cards' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('cards');
            resetForm();
          }}
        >
          Cartes
        </button>
      </div>

      {showForm && (
        <div className="admin-form-container">
          <form onSubmit={handleSubmit} className="admin-form">
            <h3>{editingItem ? `Modifier le ${itemType}` : `Nouveau ${itemType}`}</h3>
            <div className="form-group">
              <label htmlFor="title">Titre *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="price">Prix (DZD) *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                min="0"
                step="0.01"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="image">URL de l'image *</label>
              <input
                type="text"
                id="image"
                name="image"
                value={formData.image}
                onChange={handleChange}
                placeholder="https://... ou /images/mon-produit.jpg"
                required
              />
              <small className="field-hint">
                Accepte une URL complète ou un chemin local depuis le dossier <code>public</code>
                (ex : <code>/images/cahier2.jpg</code>).
              </small>
            </div>
            {activeTab === 'cards' && (
              <div className="form-group">
                <label htmlFor="type">Type de carte *</label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option value="visite">Carte de visite</option>
                  <option value="invitation">Carte d'invitation</option>
                </select>
              </div>
            )}
            <div className="form-actions">
              <button type="submit" className="btn-save">
                {editingProduct ? 'Modifier' : 'Ajouter'}
              </button>
              <button type="button" onClick={resetForm} className="btn-cancel">
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="admin-products">
        {currentItems.length === 0 ? (
          <p className="empty-message">Aucun {itemType} disponible</p>
        ) : (
          <div className="products-table">
            <table>
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Titre</th>
                  {activeTab === 'cards' && <th>Type</th>}
                  <th>Prix</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentItems.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <img
                        src={item.image}
                        alt={item.title}
                        className="table-image"
                      />
                    </td>
                    <td>{item.title}</td>
                    {activeTab === 'cards' && (
                      <td>
                        {item.type === 'visite' ? 'Carte de visite' : 'Carte d\'invitation'}
                      </td>
                    )}
                    <td>{item.price.toLocaleString('fr-DZ')} DZD</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          onClick={() => handleEdit(item)}
                          className="btn-edit"
                        >
                          Modifier
                        </button>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="btn-delete"
                        >
                          Supprimer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;

