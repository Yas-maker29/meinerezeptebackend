const { MongoClient } = require('mongodb');
require('dotenv').config();

const client = new MongoClient(process.env.MONGO_URI);

let db;

async function connectDB() {
    try {
        await client.connect();

        db = client.db('meinerezepte');

        console.log('MongoDB erfolgreich verbunden!');
    } catch (error) {
        console.error('MongoDB Verbindungsfehler:', error);
        process.exit(1);
    }
}

function getDB() {
    return db;
}

module.exports = { connectDB, getDB };