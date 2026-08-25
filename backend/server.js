const express = require('express');
const cors = require('cors');
const recipeRoutes = require('./routes/recipeRoutes');

require('dotenv').config();

const { connectDB } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'Mein Rezepte Backend läuft!' });
});

app.use('/api/recipes', recipeRoutes);

async function startServer() {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server läuft auf http://localhost:${PORT}`);
    });
}

startServer();