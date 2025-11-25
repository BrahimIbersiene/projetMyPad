// Service pour communiquer avec le backend Node.js
// Utilisez cette solution si vous préférez un backend dédié

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

/**
 * Envoie une commande au backend et déclenche l'envoi d'email
 * @param {Object} orderData - Données de la commande
 * @returns {Promise} - Promesse de l'envoi de la commande
 */
export const sendOrderToBackend = async (orderData) => {
  try {
    const response = await fetch(`${API_URL}/api/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Erreur lors de l\'envoi de la commande');
    }

    return { success: true, message: data.message };
  } catch (error) {
    console.error('❌ Erreur lors de l\'envoi de la commande:', error);
    return { success: false, message: error.message };
  }
};

/**
 * Teste la connexion au backend
 * @returns {Promise} - Promesse du test de connexion
 */
export const testBackendConnection = async () => {
  try {
    const response = await fetch(`${API_URL}/api/test`);
    const data = await response.json();
    return { success: true, message: data.message };
  } catch (error) {
    return { success: false, message: 'Backend non accessible' };
  }
};

