//hier wird die Verbindung zwischen dem Node.js-Backend und MongoDB hergestellt
//MongoDB importieren durch Importieren der Klasse MongoClient
const { MongoClient } = require('mongodb');
// Lädt die Umgebungsvariablen aus der .env-Datei,
// damit z. B. die MongoDB-Verbindungsadresse verfügbar ist.
require('dotenv').config();

// Erstellt einen MongoDB-Client mit der Verbindungsadresse
//aus der Umgebungsvariable MONGO_URI.
const client = new MongoClient(process.env.MONGO_URI);

// Variable für die MongoDB-Datenbankinstanz.
// Sie wird später in connectDB() gesetzt.
let db;

//Funktio,die Baut eine Verbindung zur MongoDB-Datenbank auf.
async function connectDB() {
    try {
        // Stellt die Verbindung zum MongoDB-Server her
        // und wartet, bis die Verbindung aufgebaut wurde.
        await client.connect();

        // Wählt die Datenbank "meinerezepte" aus
        // und speichert die Datenbankinstanz in der Variable db.
        db = client.db('meinerezepte');

        // Gibt eine Erfolgsmeldung in der Konsole aus.
        console.log('MongoDB erfolgreich verbunden!');
    } catch (error) {
        // Gibt den Verbindungsfehler in der Konsole aus ,wenn etwas schiefläuft
        console.error('MongoDB Verbindungsfehler:', error);
        process.exit(1);
    }
}

// Gibt die bereits verbundene Datenbankinstanz zurück,
// damit andere Dateien darauf zugreifen können.
function getDB() {
    return db;
}

// Exportiert die Funktionen, damit sie in anderen Dateien
// verwendet werden können.
module.exports = { connectDB, getDB };