# Boisson LMV - Application de Commande de Boissons

Application web moderne pour commander des boissons, déployée sur Cloudflare Worker.

## 🚀 Fonctionnalités

- ✅ **Commandes limitées dans le temps** : 6h00 à 12h15 uniquement
- ✅ **Marques variées** : Coca, Pepsi, Ice Tea, Red Bull, Monster, Fanta
- ✅ **Sous-marques** : Chaque marque propose plusieurs variétés
- ✅ **Contact flexible** : Numéro de téléphone ou Instagram
- ✅ **Stockage des commandes** : Via Cloudflare KV
- ✅ **Interface responsive** : Fonctionne sur desktop et mobile
- ✅ **Horloge en temps réel** : Affichage de l'heure actuelle

## 📋 Marques disponibles

### Coca
- Coca-Cola
- Coca Light
- Coca Zero

### Pepsi
- Pepsi
- Pepsi Light
- Pepsi Max

### Ice Tea
- Ice Tea Citron
- Ice Tea Pêche
- Ice Tea Framboise

### Red Bull
- Red Bull
- Red Bull Sugar Free

### Monster
- Monster
- Monster Zero
- Monster Mango

### Fanta
- Fanta Orange
- Fanta Citron
- Fanta Raisin
- Fanta Fraise

## 🛠️ Installation et Déploiement

### Prérequis
- Node.js 18.x ou supérieur
- Compte Cloudflare
- Wrangler CLI

### Installation locale

1. **Cloner ou accéder au répertoire du projet**
```bash
cd /home/alois/Desktop/code/perso/boissonlmv
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer Cloudflare**
```bash
npm install -g wrangler
wrangler login
```

### Déploiement sur Cloudflare Worker

#### Étape 1: Créer un KV Namespace

```bash
# Créer un KV namespace pour la production
wrangler kv:namespace create "ORDERS"

# Créer un KV namespace pour la preview
wrangler kv:namespace create "ORDERS" --preview
```

Cela vous donnera deux IDs. Mettez-les à jour dans `wrangler.toml` :

```toml
[[kv_namespaces]]
binding = "ORDERS"
id = "votre-id-production"
preview_id = "votre-id-preview"
```

#### Étape 2: Déployer l'application

```bash
# Déploiement local (dev)
npm start

# Déploiement en production
npm run deploy
```

## 📱 Utilisation

1. **Accéder à l'application** via votre URL Cloudflare Worker
2. **Sélectionner une boisson** dans chaque catégorie (minimum 1)
3. **Choisir votre mode de contact** : téléphone ou Instagram
4. **Entrer vos coordonnées** : numéro ou pseudo Instagram
5. **Valider la commande** (disponible entre 6h00 et 12h15)

## 🔌 API Endpoints

### GET `/`
Retourne la page HTML de l'application.

### GET `/api/drinks`
Retourne la liste des boissons disponibles et le statut des horaires.

```json
{
  "drinks": { ... },
  "isOrderingTimeValid": true
}
```

### POST `/api/orders`
Crée une nouvelle commande.

**Body:**
```json
{
  "drinks": {
    "coca": "Coca-Cola",
    "pepsi": "Pepsi Max"
  },
  "contact": "06XX XXX XXX",
  "contactType": "phone"
}
```

**Response:**
```json
{
  "success": true,
  "orderId": "1707484800000",
  "message": "Commande créée avec succès"
}
```

### GET `/api/admin/orders`
Récupère toutes les commandes (nécessite KV configuré).

```json
{
  "success": true,
  "orders": [...]
}
```

## ⚙️ Configuration

### `wrangler.toml`
- `name`: Nom du worker
- `main`: Point d'entrée du worker
- `compatibility_date`: Date de compatibilité Cloudflare
- `kv_namespaces`: Configuration du stockage KV

### `package.json`
- `scripts.start`: Exécute le worker en développement
- `scripts.deploy`: Déploie le worker en production

## 🔒 Sécurité

- ✅ CORS activé pour les requêtes cross-origin
- ✅ Validation des données côté serveur
- ✅ Validation de l'horaire de commande
- ✅ Stockage sécurisé dans Cloudflare KV
- ✅ Les commandes expirent après 24h

## 🎨 Personnalisation

### Modifier les horaires
Éditer la fonction `isOrderingTimeValid()` dans `src/index.js` :

```javascript
// Changer les horaires (en minutes depuis minuit)
const startTime = 6 * 60; // 6h00
const endTime = 12 * 60 + 15; // 12h15
```

### Ajouter des marques
Ajouter des entrées dans l'objet `DRINKS` :

```javascript
newBrand: {
  name: 'Nom de la marque',
  subBrands: ['Variante 1', 'Variante 2', 'Variante 3']
}
```

### Modifier les couleurs
Éditer les variables CSS dans la fonction `getHTMLContent()`.

## 📊 Voir les commandes

Pour consulter les commandes sans KV configuré, vous pouvez :
1. Consulter les logs Cloudflare
2. Accéder à `/api/admin/orders` (nécessite KV)
3. Recevoir les commandes via SMS ou DM Instagram

## 🐛 Dépannage

### "KV non configuré"
Assurez-vous d'avoir:
1. Créé les KV namespaces
2. Mis à jour les IDs dans `wrangler.toml`
3. Exécuté `npm run deploy`

### "Les commandes ne s'enregistrent pas"
- Vérifiez l'accès à Cloudflare KV
- Consultez les logs: `wrangler tail`

### "Port déjà utilisé"
```bash
# Changer le port
wrangler dev --port 8080
```

## 📝 Notes de déploiement

- L'application fonctionne sans KV pour les tests en développement
- Le stockage KV est recommandé pour la production
- Les commandes expirent automatiquement après 24h en production
- L'heure utilisée est l'heure du serveur Cloudflare (UTC)

## 📧 Support

Pour toute question ou amélioration, consultez la documentation Cloudflare:
- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [KV Storage](https://developers.cloudflare.com/kv/)

---

**Version**: 1.0.0  
**Dernière mise à jour**: Février 2026
