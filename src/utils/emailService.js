import emailjs from '@emailjs/browser';
import { emailConfig } from '../config/emailConfig';

/**
 * Envoie une notification email pour une nouvelle commande
 * @param {Object} orderData - Données de la commande
 * @returns {Promise} - Promesse de l'envoi de l'email
 */
export const sendOrderNotification = async (orderData) => {
  try {
    // Vérifier que la configuration est correcte
    if (
      emailConfig.serviceID === 'YOUR_SERVICE_ID' ||
      emailConfig.templateID === 'YOUR_TEMPLATE_ID' ||
      emailConfig.publicKey === 'YOUR_PUBLIC_KEY'
    ) {
      console.warn('⚠️ EmailJS non configuré. Veuillez configurer src/config/emailConfig.js');
      return { success: false, message: 'EmailJS non configuré' };
    }

    // Préparer les détails de la commande
    const orderDetails = orderData.cart
      .map((item) => {
        const baseLine = `- ${item.title} (x${item.quantity}) : ${(item.price * item.quantity).toLocaleString(
          'fr-DZ'
        )} DZD`;
        const customizationLine = item.customization
          ? `\n    Personnalisation : ${item.customization}`
          : '';
        return `${baseLine}${customizationLine}`;
      })
      .join('\n');

    // Préparer les paramètres pour le template EmailJS
    const templateParams = {
      client_name: `${orderData.firstName} ${orderData.lastName}`,
      client_phone: orderData.phone,
      wilaya: orderData.wilayaName,
      delivery_fee: orderData.deliveryFee.toLocaleString('fr-DZ'),
      order_details: orderDetails,
      subtotal: orderData.subtotal.toLocaleString('fr-DZ'),
      total_price: orderData.totalPrice.toLocaleString('fr-DZ'),
      to_email: emailConfig.adminEmail, // Email du destinataire
    };

    // Envoyer l'email via EmailJS
    const response = await emailjs.send(
      emailConfig.serviceID,
      emailConfig.templateID,
      templateParams,
      emailConfig.publicKey
    );

    console.log('✅ Email envoyé avec succès:', response);
    return { success: true, message: 'Email envoyé avec succès' };
  } catch (error) {
    console.error('❌ Erreur lors de l\'envoi de l\'email:', error);
    return { success: false, message: error.text || 'Erreur lors de l\'envoi de l\'email' };
  }
};

