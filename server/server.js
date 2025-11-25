const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Configuration de Nodemailer
// Vous pouvez utiliser Gmail, Outlook, ou un service SMTP
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail', // 'gmail', 'outlook', etc.
  auth: {
    user: process.env.EMAIL_USER, // Votre adresse email
    pass: process.env.EMAIL_PASSWORD, // Votre mot de passe ou App Password
  },
});

// Route pour envoyer une notification de commande
app.post('/api/orders', async (req, res) => {
  try {
    const orderData = req.body;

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

    // Préparer le contenu de l'email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.ADMIN_EMAIL || process.env.EMAIL_USER, // Votre email pour recevoir les notifications
      subject: `Nouvelle commande - ${orderData.firstName} ${orderData.lastName}`,
      html: `
        <h2>Nouvelle commande reçue !</h2>
        <h3>Informations du client :</h3>
        <ul>
          <li><strong>Nom :</strong> ${orderData.firstName} ${orderData.lastName}</li>
          <li><strong>Téléphone :</strong> ${orderData.phone}</li>
          <li><strong>Wilaya :</strong> ${orderData.wilayaName}</li>
        </ul>
        
        <h3>Détails de la commande :</h3>
        <pre>${orderDetails}</pre>
        
        <h3>Résumé :</h3>
        <ul>
          <li><strong>Sous-total :</strong> ${orderData.subtotal.toLocaleString('fr-DZ')} DZD</li>
          <li><strong>Frais de livraison :</strong> ${orderData.deliveryFee.toLocaleString('fr-DZ')} DZD</li>
          <li><strong>Total :</strong> ${orderData.totalPrice.toLocaleString('fr-DZ')} DZD</li>
        </ul>
        
        <p>Date de la commande : ${new Date().toLocaleString('fr-FR')}</p>
      `,
      text: `
        Nouvelle commande reçue !
        
        Informations du client :
        - Nom : ${orderData.firstName} ${orderData.lastName}
        - Téléphone : ${orderData.phone}
        - Wilaya : ${orderData.wilayaName}
        
        Détails de la commande :
        ${orderDetails}
        
        Résumé :
        - Sous-total : ${orderData.subtotal.toLocaleString('fr-DZ')} DZD
        - Frais de livraison : ${orderData.deliveryFee.toLocaleString('fr-DZ')} DZD
        - Total : ${orderData.totalPrice.toLocaleString('fr-DZ')} DZD
        
        Date de la commande : ${new Date().toLocaleString('fr-FR')}
      `,
    };

    // Envoyer l'email
    const info = await transporter.sendMail(mailOptions);
    
    console.log('✅ Email envoyé:', info.messageId);

    // Ici, vous pouvez aussi sauvegarder la commande dans une base de données
    // Par exemple avec MongoDB, PostgreSQL, etc.

    res.status(200).json({
      success: true,
      message: 'Commande enregistrée et email envoyé avec succès',
      messageId: info.messageId,
    });
  } catch (error) {
    console.error('❌ Erreur lors de l\'envoi de l\'email:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'envoi de l\'email',
      error: error.message,
    });
  }
});

// Route de test
app.get('/api/test', (req, res) => {
  res.json({ message: 'Serveur backend fonctionnel !' });
});

app.listen(PORT, () => {
  console.log(`🚀 Serveur backend démarré sur le port ${PORT}`);
  console.log(`📧 Configuration email : ${process.env.EMAIL_USER || 'Non configuré'}`);
});

