# Guide Rapide : Configuration Backend pour Emails Illimités

## 🚀 Solution Recommandée : Backend Node.js

Cette solution vous permet d'envoyer **un nombre illimité d'emails** (selon les limites de votre service email).

### Avantages
- ✅ **Pas de limite d'emails** (selon votre service email)
- ✅ Gratuit avec Gmail/Outlook
- ✅ Plus professionnel
- ✅ Extensible (base de données, etc.)

### Installation Rapide

#### 1. Installer les dépendances du backend

```bash
cd server
npm install
```

#### 2. Configurer Gmail (Recommandé)

**Étape 1 : Créer un App Password Gmail**

1. Allez sur [https://myaccount.google.com/security](https://myaccount.google.com/security)
2. Activez la **validation en 2 étapes** (si pas déjà fait)
3. Allez dans **"Mots de passe des applications"**
4. Sélectionnez **"Mail"** et votre appareil
5. Cliquez sur **"Générer"**
6. **Copiez le mot de passe de 16 caractères** (vous ne le reverrez plus !)

**Étape 2 : Créer le fichier .env**

Dans le dossier `server`, créez un fichier `.env` :

```env
EMAIL_SERVICE=gmail
EMAIL_USER=votre-email@gmail.com
EMAIL_PASSWORD=votre-app-password-de-16-caracteres
ADMIN_EMAIL=votre-email@gmail.com
PORT=5000
```

⚠️ **Important** : Utilisez l'**App Password** (16 caractères), PAS votre mot de passe Gmail normal !

#### 3. Lancer le backend

```bash
cd server
npm start
```

Vous devriez voir :
```
🚀 Serveur backend démarré sur le port 5000
📧 Configuration email : votre-email@gmail.com
```

#### 4. Lancer le frontend

Dans un autre terminal :

```bash
npm start
```

### ✅ C'est tout !

Maintenant, chaque commande enverra automatiquement un email à votre adresse.

---

## 📊 Limites par Service Email

| Service | Limite Gratuite | Notes |
|---------|----------------|-------|
| **Gmail** | 500 emails/jour | Recommandé |
| **Outlook/Hotmail** | 300 emails/jour | Bonne alternative |
| **Yahoo** | 500 emails/jour | Moins fiable |
| **SendGrid** | 100 emails/jour (gratuit) | Service professionnel |
| **Mailgun** | 1000 emails/mois (gratuit) | Pour production |

**Gmail est recommandé** car :
- 500 emails/jour = ~15 000 emails/mois (gratuit)
- Fiable et rapide
- Facile à configurer

---

## 🔧 Dépannage

### Erreur "Invalid login"
- Vérifiez que vous utilisez un **App Password**, pas votre mot de passe normal
- Assurez-vous que la validation en 2 étapes est activée

### Erreur "Connection timeout"
- Vérifiez votre connexion internet
- Vérifiez que le port 5000 n'est pas utilisé par un autre programme

### Emails non reçus
- Vérifiez votre dossier spam
- Vérifiez que `ADMIN_EMAIL` est correct dans `.env`
- Vérifiez les logs du serveur pour les erreurs

---

## 🎯 Alternative : Autres Services Email

### Option 1 : SendGrid (100 emails/jour gratuit)

1. Créez un compte sur [SendGrid](https://sendgrid.com/)
2. Générez une clé API
3. Modifiez `server/server.js` pour utiliser SendGrid

### Option 2 : Mailgun (1000 emails/mois gratuit)

1. Créez un compte sur [Mailgun](https://www.mailgun.com/)
2. Configurez votre domaine
3. Utilisez l'API Mailgun dans `server/server.js`

---

## 💡 Astuce

Pour tester rapidement sans configurer Gmail, vous pouvez utiliser un service de test comme [Mailtrap](https://mailtrap.io/) qui capture les emails sans les envoyer vraiment.

