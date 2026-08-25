const { ObjectId } = require('mongodb');
const { getDB } = require('../db');
const { validateRecipe, validateIngredients } = require('../validation');

async function getRecipes(req, res) {
    try {
        const db = getDB();

        const recipes = await db
            .collection('recipes')
            .find()
            .toArray();

        res.json(recipes);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Fehler beim Laden der Rezepte'
        });
    }
}

async function createRecipe(req, res) {
    try {
        const db = getDB();
        const recipe = req.body;

        const validationError = validateRecipe(recipe);

        if (validationError) {
            return res.status(400).json({
                message: validationError
            });
        }

        const result = await db
            .collection('recipes')
            .insertOne(recipe);

        res.status(201).json({
            message: 'Rezept erfolgreich gespeichert',
            recipeId: result.insertedId
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Fehler beim Speichern des Rezepts'
        });
    }
}

async function updateRecipe(req, res) {
    try {
        const db = getDB();

        const id = req.params.id;
        const { ingredients } = req.body;

        const validationError = validateIngredients(ingredients);

        if (validationError) {
            return res.status(400).json({
                message: validationError
            });
        }

        const result = await db
            .collection('recipes')
            .updateOne(
                { _id: new ObjectId(id) },
                {
                    $set: {
                        ingredients: ingredients
                    }
                }
            );

        if (result.matchedCount === 0) {
            return res.status(404).json({
                message: 'Rezept nicht gefunden'
            });
        }

        res.json({
            message: 'Zutaten erfolgreich aktualisiert'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Fehler beim Aktualisieren der Zutaten'
        });
    }
}

async function deleteRecipe(req, res) {
    try {
        const db = getDB();

        const id = req.params.id;

        const result = await db
            .collection('recipes')
            .deleteOne({
                _id: new ObjectId(id)
            });

        if (result.deletedCount === 0) {
            return res.status(404).json({
                message: 'Rezept nicht gefunden'
            });
        }

        res.json({
            message: 'Rezept erfolgreich gelöscht'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Fehler beim Löschen des Rezepts'
        });
    }
}

module.exports = {
    getRecipes,
    createRecipe,
    updateRecipe,
    deleteRecipe
};