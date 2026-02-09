# Guide Rapide - Boisson LMV

## 🚀 Démarrage rapide

### Installation
```bash
cd /home/alois/Desktop/code/perso/boissonlmv
npm install -g @cloudflare/wrangler
wrangler login
```

### Développement local
```bash
npm start
# Application disponible à: http://localhost:8787
# Admin à: http://localhost:8787/admin
```

### Déploiement
```bash
# Configurer KV (une seule fois)
wrangler kv:namespace create "ORDERS"
wrangler kv:namespace create "ORDERS" --preview

# Mettre à jour wrangler.toml avec les IDs reçus

# Déployer
npm run deploy
```

## 📱 Utilisation de l'application

### Pour les clients
1. Ouvrir https://boisson-lmv.votre-domaine.workers.dev
2. Sélectionner les boissons désirées
3. Choisir le mode de contact (téléphone ou Instagram)
4. Entrer les coordonnées
5. Valider la commande (disponible entre 6h00 et 12h15)

### Pour l'administration
1. Accéder à `/admin`
2. Voir toutes les commandes en temps réel
3. Rechercher des commandes par contact ou boisson
4. Exporter les données en CSV

## 🔧 Structure du projet

```
boisson-lmv/
├── src/
│   ├── index.js          # Worker principal (frontend + backend)
│   └── itty-router.js   # (optionnel)
├── public/
│   └── admin.html        # (optionnel)
├── wrangler.toml         # Configuration Cloudflare
├── package.json          # Dépendances
├── README.md             # Documentation complète
├── DEPLOYMENT.md         # Guide de déploiement
└── .gitignore
```

## 🍹 Marques disponibles

| Marque | Variétés |
|--------|----------|
| **Coca** | Cola, Light, Zero |
| **Pepsi** | Pepsi, Light, Max |
| **Ice Tea** | Citron, Pêche, Framboise |
| **Red Bull** | Original, Sugar Free |
| **Monster** | Original, Zero, Mango |
| **Fanta** | Orange, Citron, Raisin, Fraise |

## ⏰ Heures de commande

- **Ouverture**: 6h00
- **Fermeture**: 12h15
- **Hors de ces heures**: Les commandes sont désactivées

## 📧 Contact

Pour recevoir les commandes:
- **Par SMS**: Numéro de téléphone (+33 6XX XXX XXX)
- **Par Instagram**: Pseudo du compte (@username)

## ⚡ Points clés

- ✅ Application sans backend externe (Cloudflare Worker)
- ✅ Stockage avec Cloudflare KV
- ✅ Interface responsive
- ✅ Validation d'horaire en temps réel
- ✅ Export des commandes en CSV
- ✅ Panel d'administration intégré

## 🔐 Sécurité

- Les commandes expirent après 24h
- Validation côté serveur
- CORS activé pour les requêtes cross-origin
- Pas de données sensibles stockées

## 📊 Consultation des commandes

### Tableau de bord admin
Accessible à `/admin` directement depuis le bouton de la page d'accueil.

### API
```
GET /api/admin/orders
- Récupère toutes les commandes (nécessite KV)
```

## 🐛 Dépannage

### "Les commandes ne s'enregistrent pas"
- Vérifier que KV est configuré
- Consulter les logs: `wrangler tail`

### "Impossible de voir l'admin"
- Configurer le namespace KV correctement
- Redéployer: `npm run deploy`

### Logs en temps réel
```bash
wrangler tail --format pretty
```

---

**Besoin d'aide?** Consultez `README.md` ou `DEPLOYMENT.md` pour plus de détails.
