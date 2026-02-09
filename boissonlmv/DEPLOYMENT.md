# Guide de Déploiement - Boisson LMV

## Étapes rapides

### 1. Prérequis
- Compte Cloudflare créé
- Node.js installé (v18+)
- Wrangler CLI installé

### 2. Installation de Wrangler
```bash
npm install -g wrangler
```

### 3. Configuration Cloudflare
```bash
cd /home/alois/Desktop/code/perso/boissonlmv
wrangler login
```

### 4. Créer les KV Namespaces

```bash
# Pour la production
wrangler kv:namespace create "ORDERS"
# Note: cela vous donnera un ID, exemple: "abc123def456"

# Pour la preview/développement
wrangler kv:namespace create "ORDERS" --preview
# Note: cela vous donnera un ID différent
```

### 5. Mettre à jour wrangler.toml

Remplacer les IDs dans le fichier `wrangler.toml` :

```toml
[[kv_namespaces]]
binding = "ORDERS"
id = "ID-PRODUCTION-ICI"
preview_id = "ID-PREVIEW-ICI"
```

### 6. Déployer

```bash
npm run deploy
# ou
wrangler publish
```

### 7. Accéder à l'application

Votre application sera disponible à une URL comme :
```
https://boisson-lmv.votre-domaine.workers.dev
```

## Développement local

```bash
npm start
# L'application sera accessible à http://localhost:8787
```

## Dépannage

### Erreur: "wrangler: command not found"
```bash
# Réinstaller globalement
npm install -g @cloudflare/wrangler
```

### Erreur: "401 Unauthorized"
```bash
# Se reconnecter
wrangler login
```

### Erreur: "KV namespace not found"
1. Vérifier que les namespaces sont créés
2. Vérifier que les IDs dans wrangler.toml sont corrects
3. Attendre quelques minutes que les changements se propagent

## Variables d'environnement

Vous pouvez ajouter des variables d'environnement dans `wrangler.toml` :

```toml
[env.production]
vars = { ENVIRONMENT = "production", ADMIN_PASSWORD = "your-password" }

[env.staging]
vars = { ENVIRONMENT = "staging" }
```

Pour déployer dans un environnement spécifique :
```bash
wrangler publish --env production
```

## Monitorer les logs

```bash
# Voir les logs en temps réel
wrangler tail

# Voir les logs d'un déploiement spécifique
wrangler tail --format pretty
```

## Mise à jour de l'application

1. Faire les modifications dans `src/index.js`
2. Tester localement: `npm start`
3. Déployer: `npm run deploy`

## Configuration avancée

Pour plus d'options, voir `wrangler.toml`:
- Routes personnalisées
- Domaines personnalisés
- Triggers cron
- Variables d'environnement

Consultez: https://developers.cloudflare.com/workers/wrangler/configuration/

---

**Besoin d'aide?** Consultez la documentation officielle Cloudflare Workers.
