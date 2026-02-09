# TODO - Étapes d'installation et déploiement

## ✅ Terminé
- [x] Structure du projet créée
- [x] Application complète développée
- [x] Interface utilisateur responsive
- [x] API REST implementée
- [x] Panel d'administration créé
- [x] Documentation écrite

## 📋 À faire avant le déploiement

### 1. Installation locale (5 min)
- [ ] Installer Node.js 18+ (si pas déjà fait)
- [ ] Installer Wrangler: `npm install -g @cloudflare/wrangler`
- [ ] Se connecter: `wrangler login`

### 2. Configurer Cloudflare (10 min)
- [ ] Créer account Cloudflare (si nécessaire)
- [ ] Créer KV namespace production: `wrangler kv:namespace create "ORDERS"`
- [ ] Créer KV namespace preview: `wrangler kv:namespace create "ORDERS" --preview`
- [ ] Copier les IDs reçus
- [ ] Mettre à jour `wrangler.toml` avec les IDs

### 3. Tester localement (5 min)
- [ ] Lancer le serveur: `npm start`
- [ ] Accéder à http://localhost:8787
- [ ] Tester la commande (entre 6h et 12h15)
- [ ] Vérifier l'admin: http://localhost:8787/admin
- [ ] Exécuter les tests: `bash test.sh`

### 4. Déployer (2 min)
- [ ] Exécuter: `npm run deploy`
- [ ] Vérifier l'URL fournie
- [ ] Tester les endpoints API

### 5. Configuration avancée (optionnel)
- [ ] Configurer domaine personnalisé
- [ ] Ajouter authentification admin
- [ ] Configurer webhooks Discord/Slack
- [ ] Mettre en place monitoring

## 🔧 Après le déploiement

### Monitoring
- [ ] Vérifier les logs: `wrangler tail`
- [ ] Configurer alertes Cloudflare
- [ ] Monitoring des performances

### Maintenance
- [ ] Vérifier régulièrement les commandes
- [ ] Backup des données (export CSV)
- [ ] Mettre à jour les marques de boissons

### Améliorations futures
- [ ] Ajouter authentification admin
- [ ] Implémenter notifications
- [ ] Créer mobile app
- [ ] Analytics avancés

## 📞 Contacts et ressources

### Documentation
- Voir [README.md](./README.md) - Documentation complète
- Voir [DEPLOYMENT.md](./DEPLOYMENT.md) - Guide détaillé
- Voir [API.md](./API.md) - Documentation API

### Support Cloudflare
- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [KV Storage Guide](https://developers.cloudflare.com/kv/)
- [Community Discord](https://discord.gg/cloudflaredev)

## 🎯 Checklist finale

Avant de mettre en production:
- [ ] Tous les endpoints testés
- [ ] Admin accessible
- [ ] Base de données KV configurée
- [ ] Domaine configuré (optionnel)
- [ ] Logs surveillés
- [ ] Documentation mise à jour
- [ ] Team informée des heures de fonctionnement (6h-12h15)

## 📊 Métriques à suivre

Après le déploiement:
- Nombre de commandes par jour
- Boisson la plus commandée
- Heures de pic
- Taux d'erreur API
- Temps de réponse

## 💡 Tips & Tricks

### Commandes rapides
```bash
# Démarrer le développement
npm start

# Déployer en production
npm run deploy

# Voir les logs
wrangler tail

# Réinitialiser localement
wrangler dev --local

# Exécuter les tests
bash test.sh
```

### Modification des heures
Éditer `src/index.js`, fonction `isOrderingTimeValid()`:
```javascript
const startTime = 6 * 60;      // 6h00
const endTime = 12 * 60 + 15;  // 12h15
```

### Ajouter une boisson
Éditer l'objet `DRINKS` dans `src/index.js`:
```javascript
newBrand: {
  name: 'Nom',
  subBrands: ['Variante 1', 'Variante 2']
}
```

## 🚀 Succès!

Une fois déployé, vous aurez:
- ✅ Site web disponible 24/7
- ✅ Commandes en temps réel
- ✅ Admin intégré
- ✅ Scalabilité infinie
- ✅ Coûts très bas
- ✅ Zéro infrastructure à maintenir

---

**Besoin d'aide?** Consultez la documentation ou contactez Cloudflare Support.

---

**Créé**: Février 2026  
**Dernier update**: Février 2026
