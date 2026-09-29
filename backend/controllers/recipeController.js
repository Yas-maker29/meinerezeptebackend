//LOGIK der CRUD funktion ist hier

//ObjectId aus dem MongoDB-Paket importieren
const { ObjectId } = require('mongodb');
//die Funktion getDB() aus db.js importieren für DB verbindung
const { getDB } = require('../db');
//Validation importieren
const { validateRecipe, validateIngredients } = require('../validation');

async function getRecipes(req, res) {
    try {
        const db = getDB();

        //mit der Collection recipes arbeiten.
        const recipes = await db //await braucht Zeit ,Warte, bis die Datenbankabfrage fertig ist.
            .collection('recipes')
            .find()
            .toArray();

        res.json(recipes); //Antwort an den Client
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
        //Durch express.json() in server.js wird der JSON-Body geparst
        const recipe = req.body;

        //Die Funktion gibt entweder einen Fehlertext zurück oder null wert
        const validationError = validateRecipe(recipe);

        if (validationError) {
            // durcch return beendet die Funktion create
            return res.status(400).json({
                message: validationError
            });
        }

        const result = await db
            .collection('recipes')
            .insertOne(recipe);

        res.status(201).json({
            message: 'Rezept erfolgreich gespeichert',
            //Das ist die automatisch erzeugte ID des neuen Dokuments.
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
        //kommt id aus url
        const id = req.params.id;
        // Holt "ingredients" aus dem Request-Body mittels Destructuring.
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
                //bedeutet:Suche das Rezept mit genau dieser _id.
                { _id: new ObjectId(id) },
                {
                    //Er sagt:Setze dieses Feld auf diesen neuen Wert.
                    $set: {
                        ingredients: ingredients
                    }
                }
            );
        //bedeutet das:Kein Rezept mit dieser ID gefunden.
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
        //kommt die ID aus der URL.
        const id = req.params.id;

        const result = await db
            .collection('recipes')
            //Lösche ein Dokument, das zu dieser Bedingung passt.
            .deleteOne({
                _id: new ObjectId(id)
            });
        //Wenn deletedCount 0 ist:Es wurde kein Rezept gelöscht.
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

//Damit stellt man  die vier Funktionen anderen Dateien zur Verfügung.
module.exports = {
    getRecipes,
    createRecipe,
    updateRecipe,
    deleteRecipe
};