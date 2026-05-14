const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');

const app = express();
const PORT = 8000;

// Middleware CORS
app.use(cors());

// Middleware pour logger chaque requête
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
});

// Middleware d'authentification simulé
const authMiddleware = (req, res, next) => {
  // Exclure les requêtes du viewer (accès public en lecture)
  if (req.url.startsWith('/view')) {
    return next();
  }
  
  // Exclure les requêtes GET /movies (permet l'affichage public)
  if (req.method === 'GET' && req.url.startsWith('/movies')) {
    return next();
  }
  
  // Vérifier l'authentification pour les méthodes POST, PUT, DELETE
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (token === 'secret-cloud-cine') {
    next();
  } else {
    res.status(401).json({ 
      error: 'Non autorisé', 
      message: 'Authentification requise pour les opérations d\'écriture. Token: secret-cloud-cine' 
    });
  }
};

// Appliquer l'authentification
app.use(authMiddleware);

// Proxy vers movie-manager (port 3001)
app.use('/movies', createProxyMiddleware({
  target: 'http://localhost:3001',
  changeOrigin: true,
  pathRewrite: {
    '^/movies': '/api'
  },
  logLevel: 'info'
}));

// Proxy vers movie-viewer (port 3002)
app.use('/view', createProxyMiddleware({
  target: 'http://localhost:3002',
  changeOrigin: true,
  logLevel: 'info'
}));

// Route d'accueil
app.get('/', (req, res) => {
  res.json({
    service: 'API Gateway CloudCiné',
    endpoints: {
      movies: 'http://localhost:8000/movies',
      viewer: 'http://localhost:8000/view'
    },
    auth: {
      public_read: 'GET /movies/* (accès public en lecture)',
      protected_write: 'POST, PUT, DELETE /movies/* (nécessite authentification)',
      header: 'Authorization: Bearer secret-cloud-cine'
    }
  });
});

app.listen(PORT, () => {
  console.log(`API Gateway démarrée sur le port ${PORT}`);
  console.log(`Proxy /movies → http://localhost:3001`);
  console.log(`Proxy /view → http://localhost:3002`);
  console.log(`Lecture publique autorisée sur /movies`);
  console.log(`Écriture protégée: Bearer secret-cloud-cine\n`);
});