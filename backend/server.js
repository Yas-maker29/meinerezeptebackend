const express = require('express');
const cors = require('cors');
const { connectDB ,getDB} = require('./db');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Mein Rezepte Backend läuft!' });
});

async function startServer() {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server läuft auf http://localhost:${PORT}`);
    });
}


app.get('/api/recipes', async (req, res) => {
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
});
app.post('/api/recipes', async (req, res) => {
    try {
        const db = getDB();

        const recipe = req.body;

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
});
startServer();