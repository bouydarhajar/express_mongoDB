const express = require('express');
const router = express.Router();
const Film = require('../models/Film');

// POST /films - Créer un film
router.post('/films', async (req, res) => {
  try {
    const { codefilm, titre, datepublication, url, miniature } = req.body;
    
    const existingFilm = await Film.findOne({ codefilm });
    if (existingFilm) {
      return res.status(400).json({ error: 'Un film avec ce code existe déjà' });
    }
    
    const film = new Film({ codefilm, titre, datepublication, url, miniature });
    await film.save();
    
    res.status(201).json(film);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// GET /films - Liste tous les films
router.get('/films', async (req, res) => {
  try {
    const films = await Film.find().sort({ datepublication: -1 });
    res.json(films);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /films/:codefilm - Détail d'un film
router.get('/films/:codefilm', async (req, res) => {
  try {
    const film = await Film.findOne({ codefilm: req.params.codefilm });
    if (!film) {
      return res.status(404).json({ error: 'Film non trouvé' });
    }
    res.json(film);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /films/:codefilm - Modifier un film
router.put('/films/:codefilm', async (req, res) => {
  try {
    const film = await Film.findOneAndUpdate(
      { codefilm: req.params.codefilm },
      req.body,
      { new: true, runValidators: true }
    );
    if (!film) {
      return res.status(404).json({ error: 'Film non trouvé' });
    }
    res.json(film);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /films/:codefilm - Supprimer un film
router.delete('/films/:codefilm', async (req, res) => {
  try {
    const film = await Film.findOneAndDelete({ codefilm: req.params.codefilm });
    if (!film) {
      return res.status(404).json({ error: 'Film non trouvé' });
    }
    res.json({ message: 'Film supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;