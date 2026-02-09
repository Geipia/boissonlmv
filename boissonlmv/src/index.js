// Marques et boissons disponibles
const DRINKS = {
  coca: {
    name: 'Coca',
    subBrands: ['Coca-Cola', 'Coca Light', 'Coca Zero']
  },
  pepsi: {
    name: 'Pepsi',
    subBrands: ['Pepsi', 'Pepsi Light', 'Pepsi Max']
  },
  icetea: {
    name: 'Ice Tea',
    subBrands: ['Ice Tea Citron', 'Ice Tea Pêche', 'Ice Tea Framboise']
  },
  redbull: {
    name: 'Red Bull',
    subBrands: ['Red Bull', 'Red Bull Sugar Free']
  },
  monster: {
    name: 'Monster',
    subBrands: ['Monster', 'Monster Zero', 'Monster Mango']
  },
  fanta: {
    name: 'Fanta',
    subBrands: ['Fanta Orange', 'Fanta Citron', 'Fanta Raisin', 'Fanta Fraise']
  }
};

// Vérifier si la commande est dans la plage horaire (6h à 12h15)
function isOrderingTimeValid() {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  
  // Commandes entre 6h00 et 12h15
  const startTime = 6 * 60; // 6h en minutes
  const endTime = 12 * 60 + 15; // 12h15 en minutes
  const currentTime = hours * 60 + minutes;
  
  return currentTime >= startTime && currentTime <= endTime;
}

// Créer un réponse JSON
function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status: status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    }
  });
}

// Fonction pour générer le HTML
function getHTMLContent() {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Boisson LMV - Commande de Boissons</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      min-height: 100vh;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
    }

    .container {
      background: white;
      border-radius: 15px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      padding: 40px;
      max-width: 600px;
      width: 100%;
    }

    .header {
      text-align: center;
      margin-bottom: 30px;
      position: relative;
    }

    .admin-link {
      position: absolute;
      top: 0;
      right: 0;
      background: #667eea;
      color: white;
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 0.9em;
      text-decoration: none;
      transition: all 0.3s ease;
    }

    .admin-link:hover {
      background: #764ba2;
      transform: translateY(-2px);
    }

    .header h1 {
      color: #333;
      font-size: 2.5em;
      margin-bottom: 10px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .header p {
      color: #666;
      font-size: 0.95em;
    }

    .time-status {
      background: #f5f5f5;
      padding: 15px;
      border-radius: 10px;
      margin-bottom: 25px;
      text-align: center;
      border-left: 4px solid #667eea;
    }

    .time-status.closed {
      border-left-color: #e74c3c;
      background: #ffe6e6;
    }

    .time-status p {
      margin: 5px 0;
      font-weight: 500;
    }

    .time-status .status {
      font-size: 1.2em;
      font-weight: bold;
    }

    .open .status {
      color: #27ae60;
    }

    .closed .status {
      color: #e74c3c;
    }

    .current-time {
      color: #666;
      font-size: 0.9em;
      margin-top: 5px;
    }

    .drinks-section {
      margin-bottom: 30px;
    }

    .drinks-section h2 {
      color: #333;
      font-size: 1.3em;
      margin-bottom: 20px;
      border-bottom: 2px solid #667eea;
      padding-bottom: 10px;
    }

    .drink-brands {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 15px;
    }

    .drink-brand {
      background: #f9f9f9;
      border: 2px solid #e0e0e0;
      border-radius: 10px;
      padding: 15px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .drink-brand:hover {
      border-color: #667eea;
      background: #f0f4ff;
      transform: translateY(-2px);
    }

    .drink-brand.selected {
      border-color: #667eea;
      background: #e8eef9;
      box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
    }

    .drink-brand h3 {
      color: #333;
      margin-bottom: 8px;
      font-size: 1.1em;
    }

    .drink-brand input[type="radio"] {
      margin-right: 5px;
      cursor: pointer;
    }

    .drink-brand label {
      display: flex;
      align-items: center;
      cursor: pointer;
    }

    .sub-brands {
      margin-top: 10px;
      margin-left: 25px;
    }

    .sub-brands label {
      display: block;
      margin: 5px 0;
      color: #666;
      font-size: 0.9em;
      cursor: pointer;
    }

    .sub-brands input[type="radio"] {
      margin-right: 5px;
      cursor: pointer;
    }

    .contact-section {
      background: #f5f5f5;
      padding: 20px;
      border-radius: 10px;
      margin-bottom: 25px;
    }

    .contact-section h2 {
      color: #333;
      font-size: 1.3em;
      margin-bottom: 15px;
    }

    .form-group {
      margin-bottom: 15px;
    }

    .form-group label {
      display: block;
      color: #333;
      font-weight: 500;
      margin-bottom: 8px;
    }

    .form-group input,
    .form-group select {
      width: 100%;
      padding: 10px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1em;
      transition: border-color 0.3s ease;
    }

    .form-group input:focus,
    .form-group select:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    .contact-type-options {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }

    .contact-type-label {
      display: flex;
      align-items: center;
      padding: 10px;
      background: white;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .contact-type-label:hover {
      border-color: #667eea;
    }

    .contact-type-label.selected {
      border-color: #667eea;
      background: #e8eef9;
    }

    .contact-type-label input[type="radio"] {
      margin-right: 8px;
      cursor: pointer;
    }

    .submit-btn {
      width: 100%;
      padding: 12px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 10px;
      font-size: 1.1em;
      font-weight: bold;
      cursor: pointer;
      transition: all 0.3s ease;
      margin-top: 20px;
    }

    .submit-btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
    }

    .submit-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .message {
      padding: 15px;
      border-radius: 10px;
      margin-bottom: 20px;
      display: none;
    }

    .message.success {
      background: #d4edda;
      color: #155724;
      border: 1px solid #c3e6cb;
      display: block;
    }

    .message.error {
      background: #f8d7da;
      color: #721c24;
      border: 1px solid #f5c6cb;
      display: block;
    }

    @media (max-width: 600px) {
      .container {
        padding: 25px;
      }

      .header h1 {
        font-size: 1.8em;
      }

      .drink-brands {
        grid-template-columns: 1fr;
      }

      .contact-type-options {
        grid-template-columns: 1fr;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🥤 Boisson LMV</h1>
      <p>Commandez vos boissons préférées</p>
      <a href="/admin" class="admin-link">📊 Gestion</a>
    </div>

    <div id="timeStatus" class="time-status open">
      <p class="status">✅ Les commandes sont OUVERTES</p>
      <p>Disponible de 6h00 à 12h15</p>
      <p class="current-time">Heure actuelle: <span id="currentTime"></span></p>
    </div>

    <div id="message" class="message"></div>

    <form id="orderForm">
      <div class="drinks-section">
        <h2>Sélectionnez votre boisson</h2>
        <div class="drink-brands" id="drinksContainer">
          <!-- Généré par JavaScript -->
        </div>
      </div>

      <div class="contact-section">
        <h2>Vos coordonnées</h2>

        <div class="form-group">
          <label>Comment préférez-vous être contacté?</label>
          <div class="contact-type-options">
            <label class="contact-type-label selected">
              <input type="radio" name="contactType" value="phone" checked>
              <span>📱 Téléphone</span>
            </label>
            <label class="contact-type-label">
              <input type="radio" name="contactType" value="instagram">
              <span>📷 Instagram</span>
            </label>
          </div>
        </div>

        <div class="form-group">
          <label for="contact">Votre numéro ou pseudonyme:</label>
          <input type="text" id="contact" name="contact" placeholder="06XX XXX XXX ou @pseudo_instagram" required>
        </div>
      </div>

      <button type="submit" class="submit-btn" id="submitBtn">Valider ma commande</button>
    </form>
  </div>

  <script>
    let selectedDrinks = {};

    // Initialiser l'interface
    async function init() {
      try {
        const response = await fetch('/api/drinks');
        const data = await response.json();

        renderDrinks(data.drinks);
        updateTimeStatus(data.isOrderingTimeValid);

        // Mettre à jour l'heure actuelle
        updateCurrentTime();
        setInterval(updateCurrentTime, 1000);
      } catch (error) {
        console.error('Erreur:', error);
      }
    }

    function renderDrinks(drinks) {
      const container = document.getElementById('drinksContainer');
      container.innerHTML = '';

      Object.entries(drinks).forEach(([key, drink]) => {
        const div = document.createElement('div');
        div.className = 'drink-brand';
        div.innerHTML = \`
          <h3>\${drink.name}</h3>
          <div class="sub-brands">
            \${drink.subBrands.map((subBrand, index) => \`
              <label>
                <input type="radio" name="drink_\${key}" value="\${subBrand}">
                <span>\${subBrand}</span>
              </label>
            \`).join('')}
          </div>
        \`;

        // Ajouter un event listener au premier radio de chaque marque
        const radios = div.querySelectorAll('input[type="radio"]');
        radios.forEach(radio => {
          radio.addEventListener('change', (e) => {
            if (e.target.checked) {
              selectedDrinks[key] = e.target.value;
              div.classList.add('selected');
            }
          });
        });

        container.appendChild(div);
      });
    }

    function updateTimeStatus(isValid) {
      const statusDiv = document.getElementById('timeStatus');
      const submitBtn = document.getElementById('submitBtn');

      if (!isValid) {
        statusDiv.classList.remove('open');
        statusDiv.classList.add('closed');
        statusDiv.innerHTML = \`
          <p class="status">❌ Les commandes sont FERMÉES</p>
          <p>Disponible uniquement de 6h00 à 12h15</p>
          <p class="current-time">Heure actuelle: <span id="currentTime"></span></p>
        \`;
        submitBtn.disabled = true;
      }
    }

    function updateCurrentTime() {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');

      const timeElements = document.querySelectorAll('#currentTime');
      timeElements.forEach(el => {
        el.textContent = \`\${hours}h\${minutes}:\${seconds}\`;
      });

      // Vérifier si on doit activer/désactiver les commandes
      const currentMinutes = now.getHours() * 60 + now.getMinutes();
      const startTime = 6 * 60;
      const endTime = 12 * 60 + 15;
      const isValid = currentMinutes >= startTime && currentMinutes <= endTime;

      const submitBtn = document.getElementById('submitBtn');
      const statusDiv = document.getElementById('timeStatus');

      if (isValid && submitBtn.disabled) {
        submitBtn.disabled = false;
        statusDiv.classList.remove('closed');
        statusDiv.classList.add('open');
        statusDiv.innerHTML = \`
          <p class="status">✅ Les commandes sont OUVERTES</p>
          <p>Disponible de 6h00 à 12h15</p>
          <p class="current-time">Heure actuelle: <span id="currentTime"></span></p>
        \`;
        updateCurrentTime();
      } else if (!isValid && !submitBtn.disabled) {
        submitBtn.disabled = true;
        statusDiv.classList.remove('open');
        statusDiv.classList.add('closed');
        statusDiv.innerHTML = \`
          <p class="status">❌ Les commandes sont FERMÉES</p>
          <p>Disponible uniquement de 6h00 à 12h15</p>
          <p class="current-time">Heure actuelle: <span id="currentTime"></span></p>
        \`;
        updateCurrentTime();
      }
    }

    // Gérer la soumission du formulaire
    document.getElementById('orderForm').addEventListener('submit', async (e) => {
      e.preventDefault();

      const contact = document.getElementById('contact').value.trim();
      const contactType = document.querySelector('input[name="contactType"]:checked').value;

      if (!contact) {
        showMessage('Veuillez entrer vos coordonnées', 'error');
        return;
      }

      if (Object.keys(selectedDrinks).length === 0) {
        showMessage('Veuillez sélectionner au moins une boisson', 'error');
        return;
      }

      try {
        const submitBtn = document.getElementById('submitBtn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Envoi en cours...';

        const response = await fetch('/api/orders', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            drinks: selectedDrinks,
            contact: contact,
            contactType: contactType
          })
        });

        const data = await response.json();

        if (data.success) {
          showMessage(\`✅ Commande créée! ID: \${data.orderId}. Nous vous contacterons sur le \${contactType === 'phone' ? 'numéro' : 'compte Instagram'} fourni.\`, 'success');
          document.getElementById('orderForm').reset();
          selectedDrinks = {};
          document.querySelectorAll('.drink-brand').forEach(el => el.classList.remove('selected'));
        } else {
          showMessage('❌ ' + data.error, 'error');
        }

        submitBtn.disabled = false;
        submitBtn.textContent = 'Valider ma commande';
      } catch (error) {
        showMessage('❌ Erreur lors de l\'envoi', 'error');
        document.getElementById('submitBtn').disabled = false;
        document.getElementById('submitBtn').textContent = 'Valider ma commande';
      }
    });

    function showMessage(text, type) {
      const messageDiv = document.getElementById('message');
      messageDiv.textContent = text;
      messageDiv.className = 'message ' + type;

      setTimeout(() => {
        messageDiv.className = 'message';
      }, 5000);
    }

    // Gérer les changements de type de contact
    document.querySelectorAll('input[name="contactType"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        document.querySelectorAll('.contact-type-label').forEach(label => {
          label.classList.remove('selected');
        });
        e.target.closest('.contact-type-label').classList.add('selected');

        const input = document.getElementById('contact');
        if (e.target.value === 'phone') {
          input.placeholder = '06XX XXX XXX';
        } else {
          input.placeholder = '@pseudo_instagram';
        }
      });
    });

    // Initialiser
    init();
  </script>
</body>
</html>`;
}

// Gestionnaire principal
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname;

    // CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type'
        }
      });
    }

    // GET /
    if (pathname === '/' && request.method === 'GET') {
      return new Response(getHTMLContent(), {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
        }
      });
    }

    // GET /admin
    if (pathname === '/admin' && request.method === 'GET') {
      return new Response(getAdminHTMLContent(), {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
        }
      });
    }

    // GET /api/drinks
    if (pathname === '/api/drinks' && request.method === 'GET') {
      return jsonResponse({
        drinks: DRINKS,
        isOrderingTimeValid: isOrderingTimeValid()
      });
    }

    // POST /api/orders
    if (pathname === '/api/orders' && request.method === 'POST') {
      try {
        if (!isOrderingTimeValid()) {
          return jsonResponse({
            success: false,
            error: 'Les commandes sont disponibles uniquement entre 6h00 et 12h15'
          }, 400);
        }

        const body = await request.json();
        const { drinks, contact, contactType } = body;

        if (!drinks || !contact || !contactType) {
          return jsonResponse({
            success: false,
            error: 'Données manquantes'
          }, 400);
        }

        // Créer l'objet de commande
        const order = {
          id: Date.now().toString(),
          drinks: drinks,
          contact: contact,
          contactType: contactType,
          timestamp: new Date().toISOString(),
          status: 'pending'
        };

        // Sauvegarder la commande dans KV si disponible
        if (env.ORDERS) {
          await env.ORDERS.put(order.id, JSON.stringify(order), {
            expirationTtl: 86400 // Expire après 24h
          });
        }

        return jsonResponse({
          success: true,
          orderId: order.id,
          message: 'Commande créée avec succès'
        });
      } catch (error) {
        return jsonResponse({
          success: false,
          error: error.message
        }, 500);
      }
    }

    // GET /api/admin/orders
    if (pathname === '/api/admin/orders' && request.method === 'GET') {
      try {
        if (!env.ORDERS) {
          return jsonResponse({
            success: false,
            error: 'KV non configuré'
          }, 400);
        }

        const orders = [];
        const list = await env.ORDERS.list();
        
        for (const key of list.keys) {
          const order = await env.ORDERS.get(key.name, 'json');
          if (order) {
            orders.push(order);
          }
        }

        return jsonResponse({
          success: true,
          orders: orders.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        });
      } catch (error) {
        return jsonResponse({
          success: false,
          error: error.message
        }, 500);
      }
    }

    // 404
    return new Response('Not Found', { status: 404 });
  }
};

function getAdminHTMLContent() {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Admin - Boisson LMV</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: #f5f5f5;
      padding: 20px;
    }

    .container {
      max-width: 1200px;
      margin: 0 auto;
    }

    .header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 30px;
      border-radius: 10px;
      margin-bottom: 30px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .header h1 {
      font-size: 2em;
    }

    .header .stats {
      display: flex;
      gap: 30px;
      text-align: center;
    }

    .stat-item {
      background: rgba(255, 255, 255, 0.2);
      padding: 15px 25px;
      border-radius: 8px;
    }

    .stat-item .number {
      font-size: 2em;
      font-weight: bold;
      display: block;
    }

    .stat-item .label {
      font-size: 0.9em;
      opacity: 0.9;
      margin-top: 5px;
    }

    .controls {
      margin-bottom: 20px;
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
    }

    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 8px;
      cursor: pointer;
      font-size: 1em;
      transition: all 0.3s ease;
      font-weight: 500;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(102, 126, 234, 0.3);
    }

    .btn-secondary {
      background: #e0e0e0;
      color: #333;
    }

    .btn-secondary:hover {
      background: #d0d0d0;
    }

    .orders-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 20px;
    }

    .order-card {
      background: white;
      border-radius: 10px;
      padding: 20px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      transition: all 0.3s ease;
    }

    .order-card:hover {
      box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
    }

    .order-id {
      color: #667eea;
      font-weight: bold;
      font-size: 0.9em;
      margin-bottom: 10px;
    }

    .order-contact {
      display: flex;
      gap: 10px;
      margin-bottom: 15px;
      align-items: center;
    }

    .contact-type {
      display: inline-block;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 0.85em;
      font-weight: bold;
    }

    .contact-type.phone {
      background: #e3f2fd;
      color: #1976d2;
    }

    .contact-type.instagram {
      background: #f3e5f5;
      color: #7b1fa2;
    }

    .contact-value {
      font-weight: 600;
      flex: 1;
    }

    .order-drinks {
      background: #f9f9f9;
      padding: 12px;
      border-radius: 8px;
      margin-bottom: 15px;
    }

    .order-drinks h4 {
      color: #333;
      margin-bottom: 8px;
      font-size: 0.95em;
    }

    .drink-item {
      color: #666;
      padding: 4px 0;
      font-size: 0.9em;
    }

    .drink-item::before {
      content: "• ";
      color: #667eea;
      font-weight: bold;
      margin-right: 5px;
    }

    .order-time {
      color: #999;
      font-size: 0.85em;
      margin-bottom: 15px;
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
      color: #999;
    }

    .empty-state h3 {
      font-size: 1.5em;
      margin-bottom: 10px;
      color: #666;
    }

    .loading {
      text-align: center;
      padding: 40px;
      color: #667eea;
      font-size: 1.2em;
    }

    .error {
      background: #f8d7da;
      color: #721c24;
      padding: 15px;
      border-radius: 8px;
      margin-bottom: 20px;
      border: 1px solid #f5c6cb;
    }

    .search-box {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }

    .search-box input {
      flex: 1;
      padding: 10px;
      border: 2px solid #e0e0e0;
      border-radius: 8px;
      font-size: 1em;
    }

    .search-box input:focus {
      outline: none;
      border-color: #667eea;
    }

    @media (max-width: 768px) {
      .header {
        flex-direction: column;
        text-align: center;
      }

      .header .stats {
        margin-top: 20px;
        justify-content: center;
      }

      .orders-grid {
        grid-template-columns: 1fr;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div>
        <h1>📊 Admin Panel</h1>
        <p>Gestion des commandes - Boisson LMV</p>
      </div>
      <div class="stats">
        <div class="stat-item">
          <span class="number" id="totalOrders">0</span>
          <span class="label">Commandes</span>
        </div>
        <div class="stat-item">
          <span class="number" id="pendingOrders">0</span>
          <span class="label">En attente</span>
        </div>
      </div>
    </div>

    <div class="controls">
      <button class="btn btn-primary" onclick="loadOrders()">🔄 Actualiser</button>
      <button class="btn btn-secondary" onclick="exportData()">📥 Exporter</button>
      <button class="btn btn-secondary" onclick="goHome()">🏠 Accueil</button>
    </div>

    <div class="search-box">
      <input type="text" id="searchInput" placeholder="Rechercher par numéro, Instagram ou contact..." onkeyup="filterOrders()">
    </div>

    <div id="error" class="error" style="display: none;"></div>
    <div id="loading" class="loading" style="display: none;">Chargement des commandes...</div>

    <div id="ordersContainer" class="orders-grid"></div>
  </div>

  <script>
    let allOrders = [];

    async function loadOrders() {
      const loading = document.getElementById('loading');
      const error = document.getElementById('error');
      const container = document.getElementById('ordersContainer');

      loading.style.display = 'block';
      error.style.display = 'none';
      container.innerHTML = '';

      try {
        const response = await fetch('/api/admin/orders');
        const data = await response.json();

        if (!data.success) {
          throw new Error(data.error || 'Impossible de charger les commandes');
        }

        allOrders = data.orders || [];
        renderOrders(allOrders);
        updateStats();
      } catch (err) {
        error.style.display = 'block';
        error.textContent = '❌ ' + err.message + '\\n\\nNote: Assurez-vous que KV est configuré dans wrangler.toml';
      } finally {
        loading.style.display = 'none';
      }
    }

    function renderOrders(orders) {
      const container = document.getElementById('ordersContainer');

      if (!orders || orders.length === 0) {
        container.innerHTML = \`
          <div style="grid-column: 1 / -1;">
            <div class="empty-state">
              <h3>📭 Aucune commande</h3>
              <p>Les commandes apparaîtront ici entre 6h00 et 12h15.</p>
            </div>
          </div>
        \`;
        return;
      }

      container.innerHTML = orders.map(order => {
        const date = new Date(order.timestamp);
        const timeStr = date.toLocaleString('fr-FR');
        const contactIcon = order.contactType === 'phone' ? '📱' : '📷';

        const drinksHtml = Object.entries(order.drinks)
          .map(([key, value]) => \`<div class="drink-item">\${value}</div>\`)
          .join('');

        return \`
          <div class="order-card">
            <div class="order-id">ID: \${order.id}</div>
            
            <div class="order-contact">
              <span class="contact-type \${order.contactType}">\${contactIcon} \${order.contactType === 'phone' ? 'Téléphone' : 'Instagram'}</span>
              <span class="contact-value">\${escapeHtml(order.contact)}</span>
            </div>

            <div class="order-drinks">
              <h4>🥤 Boissons commandées:</h4>
              \${drinksHtml}
            </div>

            <div class="order-time">⏰ \${timeStr}</div>
          </div>
        \`;
      }).join('');
    }

    function updateStats() {
      document.getElementById('totalOrders').textContent = allOrders.length;
      document.getElementById('pendingOrders').textContent = allOrders.length;
    }

    function filterOrders() {
      const search = document.getElementById('searchInput').value.toLowerCase();
      const filtered = allOrders.filter(order => {
        const contactLower = order.contact.toLowerCase();
        const drinkValues = Object.values(order.drinks).join(' ').toLowerCase();
        return contactLower.includes(search) || drinkValues.includes(search) || order.id.includes(search);
      });
      renderOrders(filtered);
    }

    function exportData() {
      if (allOrders.length === 0) {
        alert('Aucune commande à exporter');
        return;
      }

      const csv = [
        ['ID', 'Date', 'Contact', 'Type', 'Boissons'].join(','),
        ...allOrders.map(order => [
          order.id,
          order.timestamp,
          order.contact,
          order.contactType,
          Object.values(order.drinks).join(' | ')
        ].map(v => \`"\${String(v).replace(/"/g, '""')}"\`).join(','))
      ].join('\\n');

      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', \`boisson-lmv-commandes-\${new Date().toISOString().split('T')[0]}.csv\`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }

    function goHome() {
      window.location.href = '/';
    }

    function escapeHtml(text) {
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    }

    loadOrders();
    setInterval(loadOrders, 10000);
  </script>
</body>
</html>\`;
}
