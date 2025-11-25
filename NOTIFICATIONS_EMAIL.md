# Guide de Configuration des Notifications Email

Ce guide vous explique comment configurer les notifications email pour recevoir un email à chaque commande.

## 🎯 Solution 1 : EmailJS (Recommandé pour commencer)

### Avantages
- ✅ Pas besoin de backend
- ✅ Gratuit jusqu'à 100 emails/mois
- ✅ Configuration simple et rapide
- ✅ Fonctionne directement depuis le navigateur

### Étapes de configuration

1. **Créer un compte EmailJS**
   - Allez sur [https://www.emailjs.com/](https://www.emailjs.com/)
   - Créez un compte gratuit

2. **Ajouter un service email**
   - Dans le dashboard, allez dans "Email Services"
   - Cliquez sur "Add New Service"
   - Choisissez votre fournisseur (Gmail, Outlook, etc.)
   - Suivez les instructions pour connecter votre compte
   - Notez le **Service ID**

3. **Créer un template d'email**
   - Allez dans "Email Templates"
   - Cliquez sur "Create New Template"
   - Utilisez ce template :

   **Sujet :**
   ```
   Nouvelle commande - {{client_name}}
   ```

   **Contenu (HTML) :**
   ```html
   <h2>Nouvelle commande reçue !</h2>
   
   <h3>Informations du client :</h3>
   <ul>
     <li><strong>Nom :</strong> {{client_name}}</li>
     <li><strong>Téléphone :</strong> {{client_phone}}</li>
     <li><strong>Wilaya :</strong> {{wilaya}}</li>
   </ul>
   
   <h3>Détails de la commande :</h3>
   <pre>{{order_details}}</pre>
   
   <h3>Résumé :</h3>
   <ul>
     <li><strong>Frais de livraison :</strong> {{delivery_fee}} DZD</li>
     <li><strong>Sous-total :</strong> {{subtotal}} DZD</li>
     <li><strong>Total :</strong> {{total_price}} DZD</li>
   </ul>
   ```

   - Dans "Settings", définissez "To Email" à votre adresse email
   - Notez le **Template ID**

4. **Obtenir la clé publique**
   - Allez dans "Account" > "General"
   - Copiez la **Public Key**

5. **Configurer le projet**
   - Ouvrez `src/config/emailConfig.js`
   - Remplacez les valeurs :
     ```javascript
     export const emailConfig = {
       serviceID: 'votre_service_id',
       templateID: 'votre_template_id',
       publicKey: 'votre_public_key',
       adminEmail: 'votre-email@example.com',
     };
     ```

6. **Tester**
   - Lancez l'application : `npm start`
   - Passez une commande de test
   - Vérifiez votre boîte email

---

## 🚀 Solution 2 : Backend Node.js (Plus professionnel)

### Avantages
- ✅ Plus de contrôle
- ✅ Pas de limite d'emails (selon votre service)
- ✅ Peut être étendu avec une base de données
- ✅ Plus sécurisé

### Étapes de configuration

1. **Installer les dépendances**
   ```bash
   cd server
   npm install
   ```

2. **Configurer les variables d'environnement**
   - Copiez `server/env.example.txt` en `server/.env`
   - Éditez `.env` avec vos informations

3. **Configuration Gmail (recommandé)**
   
   Pour utiliser Gmail, vous devez créer un "App Password" :
   
   a. Allez sur [https://myaccount.google.com/security](https://myaccount.google.com/security)
   
   b. Activez la validation en 2 étapes si ce n'est pas déjà fait
   
   c. Allez dans "Mots de passe des applications"
   
   d. Générez un nouveau mot de passe pour "Mail"
   
   e. Utilisez ce mot de passe (16 caractères) dans `EMAIL_PASSWORD`
   
   ⚠️ **Important** : N'utilisez PAS votre mot de passe Gmail normal, utilisez l'App Password !

4. **Lancer le serveur**
   ```bash
   cd server
   npm start
   ```
   
   Le serveur sera accessible sur `http://localhost:5000`

5. **Modifier le frontend pour utiliser le backend**
   
   Dans `src/pages/Checkout.js`, remplacez :
   ```javascript
   import { sendOrderNotification } from '../utils/emailService';
   ```
   
   Par :
   ```javascript
   import { sendOrderToBackend } from '../utils/apiService';
   ```
   
   Et dans `handleSubmit`, remplacez :
   ```javascript
   const emailResult = await sendOrderNotification(orderData);
   ```
   
   Par :
   ```javascript
   const emailResult = await sendOrderToBackend(orderData);
   ```

6. **Tester**
   - Assurez-vous que le serveur backend est lancé
   - Lancez le frontend : `npm start`
   - Passez une commande de test
   - Vérifiez votre boîte email

---

## 🔧 Dépannage

### EmailJS ne fonctionne pas
- Vérifiez que tous les IDs sont corrects dans `emailConfig.js`
- Vérifiez la console du navigateur pour les erreurs
- Assurez-vous que le template utilise les bonnes variables

### Backend ne fonctionne pas
- Vérifiez que le serveur est lancé (`npm start` dans le dossier `server`)
- Vérifiez les variables d'environnement dans `.env`
- Pour Gmail, assurez-vous d'utiliser un App Password, pas le mot de passe normal
- Vérifiez les logs du serveur pour les erreurs

### Emails non reçus
- Vérifiez votre dossier spam
- Pour Gmail, vérifiez que l'App Password est correct
- Vérifiez que `ADMIN_EMAIL` est correct dans la configuration

---

## 📧 Support

Si vous rencontrez des problèmes, vérifiez :
1. Les logs de la console (F12 dans le navigateur)
2. Les logs du serveur (si vous utilisez le backend)
3. La configuration de votre service email

