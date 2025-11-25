// Configuration EmailJS
// Pour utiliser EmailJS :
// 1. Créez un compte sur https://www.emailjs.com/
// 2. Créez un service email (Gmail, Outlook, etc.)
// 3. Créez un template d'email
// 4. Remplacez les valeurs ci-dessous par vos identifiants

export const emailConfig = {
  serviceID: 'YOUR_SERVICE_ID', // Remplacez par votre Service ID
  templateID: 'YOUR_TEMPLATE_ID', // Remplacez par votre Template ID
  publicKey: 'YOUR_PUBLIC_KEY', // Remplacez par votre Public Key
  adminEmail: 'votre-email@example.com', // Votre adresse email pour recevoir les notifications
};

// Pour obtenir ces identifiants :
// 1. Allez sur https://www.emailjs.com/
// 2. Créez un compte gratuit (100 emails/mois)
// 3. Dans "Email Services", ajoutez votre service email
// 4. Dans "Email Templates", créez un template avec ces variables :
//    - {{client_name}} : Nom du client
//    - {{client_phone}} : Téléphone du client
//    - {{wilaya}} : Wilaya de livraison
//    - {{order_details}} : Détails de la commande
//    - {{total_price}} : Prix total
// 5. Copiez les IDs dans ce fichier

