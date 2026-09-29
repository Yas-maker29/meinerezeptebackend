//hier würde entschieden welche CRUD funktion aufgerufen wird


// Importiert das Express-Framework, um den Router zu erstellen.
const express = require('express');

// Importiert die vier Controller-Funktionen,
// die später von den jeweiligen Routen aufgerufen werden.
const {
    getRecipes,
    createRecipe,
    updateRecipe,
    deleteRecipe
} = require('../controllers/recipeController');

// Erstellt einen Express-Router, über den die API-Routen definiert werden.
const router = express.Router();

router.get('/', getRecipes);

router.post('/', createRecipe);

router.put('/:id', updateRecipe);

router.delete('/:id', deleteRecipe);

// Exportiert den Router, damit er in server.js verwendet werden kann.
module.exports = router;