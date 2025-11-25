# myPad - Site Commercial de Modèles de Livres

Site e-commerce pour la vente de modèles de livres, développé avec React.

## Fonctionnalités

- **Catalogue de produits** : Affichage des modèles de livres disponibles
- **Détails des produits** : Page détaillée pour chaque modèle
- **Panier** : Gestion du panier d'achat sans compte utilisateur
- **Commande** : Formulaire de commande avec sélection de wilaya et calcul des frais de livraison
- **Administration** : Interface admin protégée pour gérer les produits (ajouter, modifier, supprimer)

## Installation

1. **Installer les dépendances** :
```bash
npm install
```

## Lancement du projet

Pour démarrer l'application en mode développement :

```bash
npm start
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## Accès Admin

- URL : `/admin`
- Mot de passe par défaut : `admin123`

⚠️ **Important** : Changez le mot de passe dans le fichier `src/pages/Admin.js` (ligne 20) avant la mise en production.

## Structure du projet

```
src/
├── components/       # Composants réutilisables
├── pages/           # Pages de l'application
├── context/          # Context React (panier)
├── data/             # Données (produits, wilayas)
└── App.js           # Composant principal
```

## Technologies utilisées

- React 18
- React Router DOM
- CSS3

## Notifications Email

Le projet utilise le **backend Node.js** par défaut pour envoyer les notifications email (solution recommandée - pas de limite d'emails).

### 🚀 Configuration Rapide (Recommandé)

1. **Installer le backend** :
```bash
cd server
npm install
```

2. **Configurer Gmail** :
   - Créez un App Password Gmail (voir `GUIDE_BACKEND_EMAIL.md`)
   - Créez `server/.env` avec vos informations :
   ```env
   EMAIL_SERVICE=gmail
   EMAIL_USER=votre-email@gmail.com
   EMAIL_PASSWORD=votre-app-password
   ADMIN_EMAIL=votre-email@gmail.com
   PORT=5000
   ```

3. **Lancer le backend** :
```bash
cd server
npm start
```

4. **Lancer le frontend** (dans un autre terminal) :
```bash
npm start
```

✅ **Avantages** :
- **Pas de limite d'emails** (500/jour avec Gmail gratuit)
- Plus professionnel
- Extensible

📖 **Guide détaillé** : Voir `GUIDE_BACKEND_EMAIL.md`

### Alternative : EmailJS (100 emails/mois - limité)

Si vous préférez EmailJS (sans backend), modifiez `src/pages/Checkout.js` :
- Remplacez `sendOrderToBackend` par `sendOrderNotification`
- Configurez `src/config/emailConfig.js`
- Voir `NOTIFICATIONS_EMAIL.md` pour plus de détails

## Notes

- Les données sont stockées dans le localStorage du navigateur
- Les images utilisent des placeholders (à remplacer par vos propres images)
- Les 48 wilayas d'Algérie sont incluses avec leurs tarifs de livraison
- Les images de démonstration sont stockées localement dans `public/images`. Remplacez-les par vos visuels (mêmes noms ou mettez à jour `src/data/products.js` / la page Admin avec vos chemins, ex. `/images/mon-produit.jpg`)
- Les clients peuvent ajouter une personnalisation (texte/noms/instructions) depuis la page produit ou directement dans le panier ; l'information est transmise dans la commande et l'email admin

