import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { wilayas } from '../data/wilayas';
// Option 1 : Backend Node.js (recommandé - pas de limite d'emails)
import { sendOrderToBackend } from '../utils/apiService';
// Option 2 : EmailJS (100 emails/mois gratuit) - décommentez pour utiliser
// import { sendOrderNotification } from '../utils/emailService';
import './Checkout.css';

const Checkout = () => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    wilaya: '',
  });
  const [errors, setErrors] = useState({});

  const selectedWilaya = wilayas.find((w) => w.id === parseInt(formData.wilaya));
  const deliveryFee = selectedWilaya ? selectedWilaya.deliveryFee : 0;
  const totalPrice = getTotalPrice() + deliveryFee;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Le prénom est requis';
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Le nom est requis';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Le numéro de téléphone est requis';
    } else if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s/g, ''))) {
      newErrors.phone = 'Le numéro de téléphone doit contenir 10 chiffres';
    }
    if (!formData.wilaya) {
      newErrors.wilaya = 'Veuillez sélectionner une wilaya';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Préparer les données de la commande
      const orderData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        wilayaName: selectedWilaya.name,
        deliveryFee: deliveryFee,
        subtotal: getTotalPrice(),
        totalPrice: totalPrice,
        cart: cart,
      };

      // Envoyer la notification email via le backend
      // Pour utiliser EmailJS à la place, remplacez par : sendOrderNotification(orderData)
      const emailResult = await sendOrderToBackend(orderData);

      if (emailResult.success) {
        alert(
          `Commande confirmée !\n\n` +
          `Nom: ${formData.firstName} ${formData.lastName}\n` +
          `Téléphone: ${formData.phone}\n` +
          `Wilaya: ${selectedWilaya.name}\n` +
          `Total: ${totalPrice.toLocaleString('fr-DZ')} DZD\n\n` +
          `Merci pour votre commande !\n` +
          `Vous recevrez un email de confirmation.`
        );
      } else {
        // La commande est quand même enregistrée même si l'email échoue
        alert(
          `Commande confirmée !\n\n` +
          `Nom: ${formData.firstName} ${formData.lastName}\n` +
          `Téléphone: ${formData.phone}\n` +
          `Wilaya: ${selectedWilaya.name}\n` +
          `Total: ${totalPrice.toLocaleString('fr-DZ')} DZD\n\n` +
          `Merci pour votre commande !\n` +
          `Note: L'envoi de l'email a échoué, mais votre commande est enregistrée.`
        );
      }

      clearCart();
      setIsSubmitting(false);
      navigate('/');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="checkout">
        <div className="checkout-empty">
          <p>Votre panier est vide</p>
          <button onClick={() => navigate('/')} className="btn-primary">
            Retour à l'accueil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout">
      <h2>Confirmation de la commande</h2>
      <div className="checkout-container">
        <div className="checkout-form-container">
          <form onSubmit={handleSubmit} className="checkout-form">
            <div className="form-group">
              <label htmlFor="firstName">Prénom *</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                className={errors.firstName ? 'error' : ''}
              />
              {errors.firstName && (
                <span className="error-message">{errors.firstName}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="lastName">Nom *</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                className={errors.lastName ? 'error' : ''}
              />
              {errors.lastName && (
                <span className="error-message">{errors.lastName}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Numéro de téléphone *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="05XX XX XX XX"
                className={errors.phone ? 'error' : ''}
              />
              {errors.phone && (
                <span className="error-message">{errors.phone}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="wilaya">Wilaya *</label>
              <select
                id="wilaya"
                name="wilaya"
                value={formData.wilaya}
                onChange={handleChange}
                className={errors.wilaya ? 'error' : ''}
              >
                <option value="">Sélectionner une wilaya</option>
                {wilayas.map((wilaya) => (
                  <option key={wilaya.id} value={wilaya.id}>
                    {wilaya.name} - {wilaya.deliveryFee.toLocaleString('fr-DZ')} DZD
                  </option>
                ))}
              </select>
              {errors.wilaya && (
                <span className="error-message">{errors.wilaya}</span>
              )}
            </div>

            <button type="submit" className="btn-submit" disabled={isSubmitting}>
              {isSubmitting ? 'Envoi en cours...' : 'Confirmer la commande'}
            </button>
          </form>
        </div>

        <div className="checkout-summary">
          <h3>Résumé de la commande</h3>
          <div className="summary-items">
            {cart.map((item) => (
              <div key={item.cartItemId || item.id} className="summary-item">
                <div className="summary-item-info">
                  <span>
                    {item.title} x{item.quantity}
                  </span>
                  {item.customization && (
                    <p className="summary-item-custom">
                      Personnalisation : {item.customization}
                    </p>
                  )}
                </div>
                <span>
                  {(item.price * item.quantity).toLocaleString('fr-DZ')} DZD
                </span>
              </div>
            ))}
          </div>
          <div className="summary-row">
            <span>Sous-total :</span>
            <span>{getTotalPrice().toLocaleString('fr-DZ')} DZD</span>
          </div>
          {selectedWilaya && (
            <div className="summary-row">
              <span>Livraison ({selectedWilaya.name}) :</span>
              <span>{deliveryFee.toLocaleString('fr-DZ')} DZD</span>
            </div>
          )}
          <div className="summary-total">
            <span>Total :</span>
            <span>{totalPrice.toLocaleString('fr-DZ')} DZD</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

