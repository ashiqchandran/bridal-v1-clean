require('dotenv').config();
const express = require('express');
const path = require('path');
const morgan = require('morgan');
const helmet = require('helmet');
const db = require('./config/db'); // you forgot to import this earlier

const mainRoutes = require('./router/user/home');

const app = express();
const PORT = process.env.PORT || 3000;

// ✅ Connect to DB
db();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(morgan('dev'));
app.use(helmet()); // safe to enable now

// Static files & views
app.use(express.static(path.join(__dirname, 'public')));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Routes
app.use('/', mainRoutes);

// Catch 404
app.use((req, res, next) => {
  res.status(404).render('404', { title: 'Page Not Found' });
});

// Global error handler (so Render doesn’t crash silently)
app.use((err, req, res, next) => {
  console.error('❌ Server Error:', err.stack);
  res.status(500).send('Something broke!');
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
