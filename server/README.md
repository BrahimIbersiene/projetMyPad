# Backend myPad - Serveur Node.js

Backend pour gérer les commandes et envoyer des notifications par email.

## Installation

1. **Installer les dépendances** :
```bash
cd server
npm install
```

2. **Configurer les variables d'environnement** :
```bash
cp .env.example .env
```

Puis éditez le fichier `.env` avec vos informations :
- `EMAIL_USER` : Votre adresse email
- `EMAIL_PASSWORD` : Votre mot de passe ou App Password
- `ADMIN_EMAIL` : Email où recevoir les notifications (peut être le même que EMAIL_USER)
- `EMAIL_SERVICE` : Service email utilisé (gmail, outlook, etc.)

## Configuration Gmail

Pour utiliser Gmail, vous devez créer un "App Password" :

1. Allez sur https://myaccount.google.com/security
2. Activez la validation en 2 étapes si ce n'est pas déjà fait
3. Allez dans "Mots de passe des applications"
4. Générez un nouveau mot de passe pour "Mail"
5. Utilisez ce mot de passe (pas votre mot de passe Gmail normal) dans `.env`

## Lancement

```bash
npm start
```

Pour le développement avec rechargement automatique :
```bash
npm run dev
```

Le serveur sera accessible sur `http://localhost:5000`

## API

### POST /api/orders
Envoie une notification email pour une nouvelle commande.

**Body :**
```json
{
  "firstName": "Prénom",
  "lastName": "Nom",
  "phone": "0555555555",
  "wilayaName": "Alger",
  "deliveryFee": 200,
  "subtotal": 5000,
  "totalPrice": 5200,
  "cart": [...]
}
```

### GET /api/test
Teste si le serveur fonctionne.

