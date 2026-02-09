# Exemples API - Boisson LMV

## 1. Obtenir les informations des boissons

### Requête
```bash
curl -X GET http://localhost:8787/api/drinks
```

### Réponse
```json
{
  "drinks": {
    "coca": {
      "name": "Coca",
      "subBrands": ["Coca-Cola", "Coca Light", "Coca Zero"]
    },
    "pepsi": {
      "name": "Pepsi",
      "subBrands": ["Pepsi", "Pepsi Light", "Pepsi Max"]
    },
    "icetea": {
      "name": "Ice Tea",
      "subBrands": ["Ice Tea Citron", "Ice Tea Pêche", "Ice Tea Framboise"]
    },
    "redbull": {
      "name": "Red Bull",
      "subBrands": ["Red Bull", "Red Bull Sugar Free"]
    },
    "monster": {
      "name": "Monster",
      "subBrands": ["Monster", "Monster Zero", "Monster Mango"]
    },
    "fanta": {
      "name": "Fanta",
      "subBrands": ["Fanta Orange", "Fanta Citron", "Fanta Raisin", "Fanta Fraise"]
    }
  },
  "isOrderingTimeValid": true
}
```

## 2. Créer une commande

### Requête
```bash
curl -X POST http://localhost:8787/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "drinks": {
      "coca": "Coca-Cola",
      "pepsi": "Pepsi Max",
      "fanta": "Fanta Orange"
    },
    "contact": "06 12 34 56 78",
    "contactType": "phone"
  }'
```

### Réponse (Succès)
```json
{
  "success": true,
  "orderId": "1707484800000",
  "message": "Commande créée avec succès"
}
```

### Réponse (Erreur - Hors horaires)
```json
{
  "success": false,
  "error": "Les commandes sont disponibles uniquement entre 6h00 et 12h15"
}
```

### Réponse (Erreur - Données manquantes)
```json
{
  "success": false,
  "error": "Données manquantes"
}
```

## 3. Créer une commande avec Instagram

### Requête
```bash
curl -X POST http://localhost:8787/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "drinks": {
      "monster": "Monster Zero",
      "redbull": "Red Bull"
    },
    "contact": "@mon_pseudo_instagram",
    "contactType": "instagram"
  }'
```

### Réponse
```json
{
  "success": true,
  "orderId": "1707484800123",
  "message": "Commande créée avec succès"
}
```

## 4. Récupérer toutes les commandes (Admin)

### Requête
```bash
curl -X GET http://localhost:8787/api/admin/orders
```

### Réponse
```json
{
  "success": true,
  "orders": [
    {
      "id": "1707484800000",
      "drinks": {
        "coca": "Coca-Cola",
        "pepsi": "Pepsi Max"
      },
      "contact": "06 12 34 56 78",
      "contactType": "phone",
      "timestamp": "2024-02-09T12:00:00.000Z",
      "status": "pending"
    },
    {
      "id": "1707484860000",
      "drinks": {
        "monster": "Monster Zero"
      },
      "contact": "@instagram_user",
      "contactType": "instagram",
      "timestamp": "2024-02-09T12:01:00.000Z",
      "status": "pending"
    }
  ]
}
```

## 5. Exemples JavaScript/Fetch

### Obtenir les boissons
```javascript
fetch('/api/drinks')
  .then(res => res.json())
  .then(data => {
    console.log('Boissons disponibles:', data.drinks);
    console.log('Commandes ouvertes:', data.isOrderingTimeValid);
  });
```

### Créer une commande
```javascript
const order = {
  drinks: {
    coca: 'Coca-Cola',
    pepsi: 'Pepsi Max'
  },
  contact: '06 12 34 56 78',
  contactType: 'phone'
};

fetch('/api/orders', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(order)
})
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      console.log('Commande créée! ID:', data.orderId);
    } else {
      console.error('Erreur:', data.error);
    }
  });
```

### Récupérer les commandes (Admin)
```javascript
fetch('/api/admin/orders')
  .then(res => res.json())
  .then(data => {
    if (data.success) {
      console.log('Nombre de commandes:', data.orders.length);
      data.orders.forEach(order => {
        console.log(`ID: ${order.id}, Contact: ${order.contact}`);
      });
    }
  });
```

## 6. Exemples Python

### Créer une commande
```python
import requests
import json

url = 'http://localhost:8787/api/orders'
payload = {
    'drinks': {
        'coca': 'Coca-Cola',
        'fanta': 'Fanta Orange'
    },
    'contact': '06 12 34 56 78',
    'contactType': 'phone'
}

response = requests.post(url, json=payload)
data = response.json()

if data['success']:
    print(f"Commande créée avec ID: {data['orderId']}")
else:
    print(f"Erreur: {data['error']}")
```

### Récupérer les commandes
```python
import requests

url = 'http://localhost:8787/api/admin/orders'
response = requests.get(url)
data = response.json()

if data['success']:
    for order in data['orders']:
        print(f"ID: {order['id']}, Contact: {order['contact']}")
```

## 7. CORS et préflight

Toutes les requêtes supportent CORS. Le préflight OPTIONS est géré automatiquement :

```bash
curl -X OPTIONS http://localhost:8787/api/orders \
  -H "Access-Control-Request-Method: POST" \
  -H "Access-Control-Request-Headers: Content-Type" \
  -v
```

## 8. Codes HTTP

| Code | Signification |
|------|---------------|
| 200 | Succès |
| 400 | Requête invalide (données manquantes ou hors horaires) |
| 404 | Endpoint non trouvé |
| 500 | Erreur serveur |

## 9. Validation des données

### Structure d'une commande valide
```json
{
  "drinks": {
    "coca": "Coca-Cola",
    "pepsi": "Pepsi Max"
  },
  "contact": "06 12 34 56 78 ou @instagram",
  "contactType": "phone ou instagram"
}
```

### Règles de validation
- `drinks`: Objet avec au moins 1 boisson
- `contact`: Chaîne non vide (numéro ou pseudo)
- `contactType`: "phone" ou "instagram"
- L'heure doit être entre 6h00 et 12h15

## 10. Déploiement avec variables

```bash
# Accéder à la page locale
http://localhost:8787

# Accéder à l'admin
http://localhost:8787/admin

# Accéder à l'API
http://localhost:8787/api/drinks
http://localhost:8787/api/orders (POST)
http://localhost:8787/api/admin/orders (GET)
```

---

**Note**: Tous les exemples utilisent `localhost:8787`. En production, remplacez par votre URL Cloudflare Worker.
