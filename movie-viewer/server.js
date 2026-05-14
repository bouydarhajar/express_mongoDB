const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3002;
const API_GATEWAY_URL = 'http://localhost:8000';

// Configuration du moteur de template EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware pour fichiers statiques
app.use(express.static(path.join(__dirname, 'public')));

// Route GET / - Afficher la grille de films
app.get('/', async (req, res) => {
  try {
    const response = await axios.get(`${API_GATEWAY_URL}/movies/api/films`);
    const films = response.data;
    
    res.render('index', { films });
  } catch (error) {
    console.error('Erreur:', error.message);
    res.render('index', { films: [], error: 'Impossible de charger les films' });
  }
});

// Route pour afficher les détails d'un film
app.get('/film/:codefilm', async (req, res) => {
  try {
    const { codefilm } = req.params;
    const response = await axios.get(`${API_GATEWAY_URL}/movies/api/films/${codefilm}`);
    const film = response.data;
    
    res.render('film-detail', { film });
  } catch (error) {
    console.error('Erreur:', error.message);
    res.status(404).render('error', { message: 'Film non trouvé' });
  }
});

app.listen(PORT, () => {
  console.log(`Movie Viewer démarré sur le port ${PORT}`);
  console.log(`API Gateway: ${API_GATEWAY_URL}`);
});