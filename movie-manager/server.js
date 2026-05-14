const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const filmsRoutes = require('./routes/films');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', filmsRoutes);

// Connexion MongoDB
mongoose.connect('mongodb://localhost:27018/movie_db')
.then(() => {
  console.log('Connecté à MongoDB (movie_db)');
  app.listen(PORT, () => {
    console.log(`Movie Manager démarré sur le port ${PORT}`);
  });
})
.catch(err => {
  console.error('Erreur de connexion MongoDB:', err);
  process.exit(1);
});