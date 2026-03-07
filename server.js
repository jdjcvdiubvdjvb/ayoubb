const express = require('express');
const cors    = require('cors');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ─────────────────────────────────────────
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString().slice(11,19)}] ${req.method} ${req.path}`);
  next();
});

// ── Static Files ───────────────────────────────────────
app.use(express.static(path.join(__dirname)));
app.use('/images', express.static(path.join(__dirname, 'images')));

// ── API Routes ─────────────────────────────────────────
app.use('/api/cars',         require('./routes/cars'));
app.use('/api/contact',      require('./routes/contact'));
app.use('/api/services',     require('./routes/services'));
app.use('/api/testimonials', require('./routes/testimonials'));

app.get('/api/health', (req, res) => {
  res.json({ success: true, data: { status: 'ok', version: '2.0.0', timestamp: new Date().toISOString() } });
});

// ── API 404 ────────────────────────────────────────────
app.use('/api', (req, res) => {
  res.status(404).json({ success: false, error: `Route ${req.path} non trouvée` });
});

// ── Frontend ───────────────────────────────────────────
app.get('/contact', (req, res) => res.sendFile(path.join(__dirname, 'contact.html')));
app.get('/stock',   (req, res) => res.sendFile(path.join(__dirname, 'stock.html')));
app.get('/about',   (req, res) => res.sendFile(path.join(__dirname, 'about.html')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// ── Error Handler ──────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('[ERROR]', err.message);
  res.status(500).json({ success: false, error: 'Erreur serveur interne' });
});

app.listen(PORT, () => {
  console.log('\n╔═══════════════════════════════════════╗');
  console.log('║   🚗  YounsCars Pro Server v2.0       ║');
  console.log('╠═══════════════════════════════════════╣');
  console.log(`║   🌍  http://localhost:${PORT}           ║`);
  console.log(`║   📡  http://localhost:${PORT}/api       ║`);
  console.log('╚═══════════════════════════════════════╝\n');
});
