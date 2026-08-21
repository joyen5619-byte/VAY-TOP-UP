const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const path = require('path');
const fs = require('fs');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcryptjs');
const helmet = require('helmet')
const app = express();
const PORT = process.env.PORT || 3000;
// ========== SECURITY ==========
app.disable('x-powered-by');
app.set('trust proxy', 1);

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "https://cdn.tailwindcss.com", "'unsafe-inline'"],
      styleSrc: ["'self'", "https://fonts.googleapis.com", "'unsafe-inline'"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:"],
      connectSrc: ["'self'"],
      frameSrc: ["'none'"],
      objectSrc: ["'none'"],
      upgradeInsecureRequests: [],
    },
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  },
  referrerPolicy: { policy: "strict-origin-when-cross-origin" },
  frameguard: { action: "deny" },
}));
// ============ DATABASE (JSON files) ============
const DB_DIR = path.join(__dirname, 'database');
if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });

const DB = {
  games: path.join(DB_DIR, 'games.json'),
  packages: path.join(DB_DIR, 'packages.json'),
  orders: path.join(DB_DIR, 'orders.json'),
  settings: path.join(DB_DIR, 'settings.json'),
  admin: path.join(DB_DIR, 'admin.json')
};

function readDB(file) {
  try {
    if (!fs.existsSync(file)) return [];
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (e) {
    return [];
  }
}

function writeDB(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
}

// Seed initial data
function seedData() {
  if (!fs.existsSync(DB.games) || readDB(DB.games).length === 0) {
    writeDB(DB.games, [
      { id: 'ff', name: 'Free Fire', name_km: 'Free Fire', icon: '🔥', color: '#FF6B00', active: true, image: 'https://cdn-icons-png.flaticon.com/128/5969/5969105.png' },
      { id: 'mlbb', name: 'Mobile Legends', name_km: 'Mobile Legends', icon: '⚔️', color: '#1E90FF', active: true, image: 'https://cdn-icons-png.flaticon.com/128/5968/5968778.png' },
      { id: 'pubg', name: 'PUBG Mobile', name_km: 'PUBG Mobile', icon: '🎯', color: '#FFD700', active: true, image: 'https://cdn-icons-png.flaticon.com/128/5968/5968757.png' },
      { id: 'hok', name: 'Honor of Kings', name_km: 'Honor of Kings', icon: '👑', color: '#9B59B6', active: true, image: 'https://cdn-icons-png.flaticon.com/128/2504/2504911.png' },
      { id: 'genshin', name: 'Genshin Impact', name_km: 'Genshin Impact', icon: '🌀', color: '#5DADE2', active: true, image: 'https://cdn-icons-png.flaticon.com/128/5968/5968779.png' },
      { id: 'roblox', name: 'Roblox', name_km: 'Roblox', icon: '🧱', color: '#E74C3C', active: true, image: 'https://cdn-icons-png.flaticon.com/128/5968/5968853.png' },
      { id: 'codm', name: 'Call of Duty', name_km: 'Call of Duty Mobile', icon: '🔫', color: '#27AE60', active: true, image: 'https://cdn-icons-png.flaticon.com/128/5969/5969101.png' },
      { id: 'blood', name: 'Blood Strike', name_km: 'Blood Strike', icon: '🩸', color: '#C0392B', active: true, image: 'https://cdn-icons-png.flaticon.com/128/2504/2504933.png' }
    ]);
  }

  if (!fs.existsSync(DB.packages) || readDB(DB.packages).length === 0) {
    writeDB(DB.packages, [
      // Free Fire
      { id: 'ff-50', game_id: 'ff', name: '50 💎', diamonds: 50, price: 0.99, price_khr: 4000, bonus: 0, popular: false },
      { id: 'ff-100', game_id: 'ff', name: '100 💎', diamonds: 100, price: 1.99, price_khr: 8000, bonus: 0, popular: false },
      { id: 'ff-310', game_id: 'ff', name: '310 💎', diamonds: 310, price: 4.99, price_khr: 20000, bonus: 31, popular: true },
      { id: 'ff-520', game_id: 'ff', name: '520 💎', diamonds: 520, price: 7.99, price_khr: 32000, bonus: 52, popular: true },
      { id: 'ff-1060', game_id: 'ff', name: '1060 💎', diamonds: 1060, price: 15.99, price_khr: 64000, bonus: 106, popular: true },
      { id: 'ff-2180', game_id: 'ff', name: '2180 💎', diamonds: 2180, price: 31.99, price_khr: 128000, bonus: 218, popular: false },
      { id: 'ff-5600', game_id: 'ff', name: '5600 💎', diamonds: 5600, price: 79.99, price_khr: 320000, bonus: 560, popular: false },
      // MLBB
      { id: 'ml-50', game_id: 'mlbb', name: '50 💎 + 5', diamonds: 55, price: 0.99, price_khr: 4000, bonus: 5, popular: false },
      { id: 'ml-150', game_id: 'mlbb', name: '150 💎 + 15', diamonds: 165, price: 2.99, price_khr: 12000, bonus: 15, popular: true },
      { id: 'ml-250', game_id: 'mlbb', name: '250 💎 + 25', diamonds: 275, price: 4.99, price_khr: 20000, bonus: 25, popular: true },
      { id: 'ml-500', game_id: 'mlbb', name: '500 💎 + 65', diamonds: 565, price: 9.99, price_khr: 40000, bonus: 65, popular: true },
      { id: 'ml-1000', game_id: 'mlbb', name: '1000 💎 + 150', diamonds: 1150, price: 19.99, price_khr: 80000, bonus: 150, popular: false },
      // PUBG
      { id: 'pubg-60', game_id: 'pubg', name: '60 UC', diamonds: 60, price: 0.99, price_khr: 4000, bonus: 0, popular: false },
      { id: 'pubg-325', game_id: 'pubg', name: '325 UC', diamonds: 325, price: 4.99, price_khr: 20000, bonus: 0, popular: true },
      { id: 'pubg-660', game_id: 'pubg', name: '660 UC', diamonds: 660, price: 9.99, price_khr: 40000, bonus: 0, popular: true },
      { id: 'pubg-1800', game_id: 'pubg', name: '1800 UC', diamonds: 1800, price: 24.99, price_khr: 100000, bonus: 0, popular: false },
      // HOK
      { id: 'hok-60', game_id: 'hok', name: '60 Tokens', diamonds: 60, price: 0.99, price_khr: 4000, bonus: 0, popular: false },
      { id: 'hok-300', game_id: 'hok', name: '300 Tokens', diamonds: 300, price: 4.99, price_khr: 20000, bonus: 0, popular: true },
      { id: 'hok-980', game_id: 'hok', name: '980 Tokens', diamonds: 980, price: 14.99, price_khr: 60000, bonus: 0, popular: true },
      // Genshin
      { id: 'gi-60', game_id: 'genshin', name: '60 Genesis', diamonds: 60, price: 0.99, price_khr: 4000, bonus: 0, popular: false },
      { id: 'gi-300', game_id: 'genshin', name: '300 Genesis', diamonds: 300, price: 4.99, price_khr: 20000, bonus: 0, popular: true },
      { id: 'gi-980', game_id: 'genshin', name: '980 Genesis', diamonds: 980, price: 14.99, price_khr: 60000, bonus: 0, popular: true },
      // Roblox
      { id: 'rb-80', game_id: 'roblox', name: '80 Robux', diamonds: 80, price: 0.99, price_khr: 4000, bonus: 0, popular: false },
      { id: 'rb-400', game_id: 'roblox', name: '400 Robux', diamonds: 400, price: 4.99, price_khr: 20000, bonus: 0, popular: true },
      { id: 'rb-800', game_id: 'roblox', name: '800 Robux', diamonds: 800, price: 9.99, price_khr: 40000, bonus: 0, popular: true },
      // CODM
      { id: 'cod-80', game_id: 'codm', name: '80 CP', diamonds: 80, price: 0.99, price_khr: 4000, bonus: 0, popular: false },
      { id: 'cod-400', game_id: 'codm', name: '400 CP', diamonds: 400, price: 4.99, price_khr: 20000, bonus: 0, popular: true },
      { id: 'cod-800', game_id: 'codm', name: '800 CP', diamonds: 800, price: 9.99, price_khr: 40000, bonus: 0, popular: true },
      // Blood Strike
      { id: 'bs-60', game_id: 'blood', name: '60 Gold', diamonds: 60, price: 0.99, price_khr: 4000, bonus: 0, popular: false },
      { id: 'bs-300', game_id: 'blood', name: '300 Gold', diamonds: 300, price: 4.99, price_khr: 20000, bonus: 0, popular: true },
      { id: 'bs-680', game_id: 'blood', name: '680 Gold', diamonds: 680, price: 9.99, price_khr: 40000, bonus: 0, popular: true }
    ]);
  }

  if (!fs.existsSync(DB.orders)) writeDB(DB.orders, []);

  if (!fs.existsSync(DB.settings)) {
    writeDB(DB.settings, {
      store_name: 'Dalin Style Store',
      store_name_km: 'ហាងពេជ្រដូច Dalin',
      phone: '010 992 888',
      telegram: 'https://t.me/yourchannel',
      facebook: 'https://facebook.com/yourpage',
      aba_account: '020 122 019',
      aba_name: 'YOUR NAME',
      wing_account: '010 992 888',
      wing_name: 'YOUR NAME',
      truemoney: '010 992 888',
      qr_image: '',
      notice: 'ដាក់ភ្លាម បានភ្លាម ១០០% សុវត្ថិភាព',
      notice_en: 'Instant top-up 100% Safe'
    });
  }

  if (!fs.existsSync(DB.admin)) {
    // password: admin123
    const hash = bcrypt.hashSync('admin123', 10);
    writeDB(DB.admin, { username: 'admin', password: hash });
  }
}

seedData();

// ============ MIDDLEWARE ============
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());
app.use(session({
  secret: process.env.SESSION_SECRET || 'dalin-style-secret-key-change-me-2026',
  resave: false,
  saveUninitialized: false,          // ប្តូរពី true → false
  cookie: {
    maxAge: 24 * 60 * 60 * 1000,     // 1 ថ្ងៃ
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',  // សំខាន់!
    sameSite: 'lax'                  // ការពារ CSRF
  }
}));

// Make settings available to all views
app.use((req, res, next) => {
  res.locals.settings = readDB(DB.settings);
  res.locals.user = req.session.user || null;
  next();
});

// ============ ROUTES ============

// Home
app.get('/', (req, res) => {
  const games = readDB(DB.games).filter(g => g.active);
  res.render('index', { games, title: 'ទំព័រដើម' });
});

// Game packages
app.get('/game/:id', (req, res) => {
  const games = readDB(DB.games);
  const game = games.find(g => g.id === req.params.id);
  if (!game) return res.redirect('/');
  const packages = readDB(DB.packages).filter(p => p.game_id === game.id);
  res.render('game', { game, packages, title: game.name_km });
});

// Create order
app.post('/order', (req, res) => {
  const { package_id, player_id, player_name, payment_method, note } = req.body;
  const packages = readDB(DB.packages);
  const pkg = packages.find(p => p.id === package_id);
  if (!pkg) return res.status(400).json({ success: false, message: 'កញ្ចប់មិនត្រឹមត្រូវ' });

  if (!player_id || player_id.trim().length < 3) {
    return res.status(400).json({ success: false, message: 'សូមបញ្ចូល Player ID ឲ្យត្រឹមត្រូវ' });
  }

  const order = {
    id: uuidv4().slice(0, 8).toUpperCase(),
    package_id: pkg.id,
    game_id: pkg.game_id,
    package_name: pkg.name,
    diamonds: pkg.diamonds,
    price: pkg.price,
    price_khr: pkg.price_khr,
    player_id: player_id.trim(),
    player_name: (player_name || '').trim(),
    payment_method: payment_method || 'ABA',
    note: (note || '').trim(),
    status: 'pending', // pending | paid | processing | completed | cancelled
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  const orders = readDB(DB.orders);
  orders.unshift(order);
  writeDB(DB.orders, orders);

  res.json({ success: true, order_id: order.id, message: 'បង្កើតការបញ្ជាទិញជោគជ័យ' });
});

// Order status page
app.get('/order/:id', (req, res) => {
  const orders = readDB(DB.orders);
  const order = orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).render('404', { title: 'រកមិនឃើញ' });
  const games = readDB(DB.games);
  const game = games.find(g => g.id === order.game_id);
  res.render('order', { order, game, title: 'ស្ថានភាពការបញ្ជាទិញ' });
});

// Search order
app.get('/check', (req, res) => {
  res.render('check', { title: 'ពិនិត្យការបញ្ជាទិញ' });
});

app.post('/check', (req, res) => {
  const { order_id, player_id } = req.body;
  const orders = readDB(DB.orders);
  let order = null;
  if (order_id) {
    order = orders.find(o => o.id.toUpperCase() === order_id.toUpperCase());
  } else if (player_id) {
    order = orders.find(o => o.player_id === player_id.trim());
  }
  if (!order) {
    return res.render('check', { title: 'ពិនិត្យការបញ្ជាទិញ', error: 'រកមិនឃើញការបញ្ជាទិញ' });
  }
  res.redirect('/order/' + order.id);
});

// ============ ADMIN ============
function requireAdmin(req, res, next) {
  if (req.session && req.session.admin) return next();
  res.redirect('/admin/login');
}

app.get('/admin/login', (req, res) => {
  if (req.session.admin) return res.redirect('/admin');
  res.render('admin/login', { title: 'Admin Login', error: null });
});

app.post('/admin/login', (req, res) => {
  const { username, password } = req.body;
  const admin = readDB(DB.admin);
  if (username === admin.username && (password === admin.password || bcrypt.compareSync(password, admin.password))) {
    req.session.admin = true;
    return res.redirect('/admin');
  }
  res.render('admin/login', { title: 'Admin Login', error: 'ឈ្មោះ ឬ ពាក្យសម្ងាត់មិនត្រឹមត្រូវ' });
});

app.get('/admin/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/admin/login');
});

app.get('/admin', requireAdmin, (req, res) => {
  const orders = readDB(DB.orders);
  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.status === 'pending').length,
    paid: orders.filter(o => o.status === 'paid').length,
    completed: orders.filter(o => o.status === 'completed').length,
    today: orders.filter(o => o.created_at.startsWith(new Date().toISOString().slice(0, 10))).length
  };
  res.render('admin/dashboard', { orders: orders.slice(0, 50), stats, title: 'Admin Dashboard' });
});

app.post('/admin/order/:id/status', requireAdmin, (req, res) => {
  const { status } = req.body;
  const orders = readDB(DB.orders);
  const idx = orders.findIndex(o => o.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false });
  orders[idx].status = status;
  orders[idx].updated_at = new Date().toISOString();
  writeDB(DB.orders, orders);
  res.json({ success: true });
});

app.get('/admin/packages', requireAdmin, (req, res) => {
  const packages = readDB(DB.packages);
  const games = readDB(DB.games);
  res.render('admin/packages', { packages, games, title: 'Manage Packages' });
});

app.get('/admin/settings', requireAdmin, (req, res) => {
  res.render('admin/settings', { title: 'Settings', query: req.query });
});

app.post('/admin/settings', requireAdmin, (req, res) => {
  const current = readDB(DB.settings);
  const updated = { ...current, ...req.body };
  writeDB(DB.settings, updated);
  res.redirect('/admin/settings?success=1');
});

// 404
app.use((req, res) => {
  res.status(404).render('404', { title: 'រកមិនឃើញ' });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Game Top-up Store running at http://localhost:${PORT}`);
  console.log(`📦 Admin: http://localhost:${PORT}/admin/login`);
  console.log(`🔑 Username: admin | Password: admin123\n`);
});
