//Hier wird das Paket Express importiert und Zugriff darauf haben.
const express = require('express');
//Hier wird das Paket cors importiert
const cors = require('cors');
//Datei Routes importieren
const recipeRoutes = require('./routes/recipeRoutes');

//dotenv liest Werte aus einer .env-Datei und stellt sie über process.env zur Verfügung.
require('dotenv').config();

//Hier wird connectDB aus db.js importiert.
const { connectDB } = require('./db');

//Jetzt wird die Express-Anwendung erzeugt.
const app = express();
//bedeutet Verwende den Port aus process.env.PORT. Falls keiner vorhanden ist, verwende 3000.
const PORT = process.env.PORT || 3000;

//Hier wird CORS als Middleware registriert.
app.use(cors());
//JSON Middleware sorgt dafür, dass Express JSON-Daten aus dem Request-Body lesen kann.
app.use(express.json());

//GET-Route definieren
app.get('/', (req, res) => {
    res.json({ message: 'Mein Rezepte Backend läuft!' });
});

//verbindung von Routes mit der Express-App.(Alle Routen aus recipeRoutes beginnen mit /api/recipes.)
app.use('/api/recipes', recipeRoutes);

//hier asynchrone Funktion definieren
async function startServer() {

    //Datenbank verbinden ,bedeutet Warte darauf, dass connectDB() fertig ist.
    await connectDB();
    //Jetzt startet der HTTP-Server.
    app.listen(PORT, () => {
        //Das ist eine Callback-Funktion.,Sie wird ausgeführt, sobald app.listen() erfolgreich gestartet wurde.
        console.log(`Server läuft auf http://localhost:${PORT}`);
    });
}

startServer();