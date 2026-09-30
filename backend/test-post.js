// Das eingebaute Node.js-Modul "http" wird importiert.
// Damit können wir HTTP-Anfragen an unseren Server senden.
const http = require('http');

// JSON.stringify() wandelt das JavaScript-Objekt in einen JSON-String um,
const data = JSON.stringify({
    name: 'Spaghetti Carbonara',
    ingredients: [
        'Spaghetti',
        'Eier',
        'Parmesan',
        'Speck'
    ]
});

// Hier werden die Einstellungen für unsere HTTP-Anfrage festgelegt.
const options = {
    hostname: 'localhost',
    port: 3000,
    // Die API-Adresse, an die wir die Daten senden.
    path: '/api/recipes',
    method: 'POST',
    // Hier werden zusätzliche Informationen über unsere Anfrage angegeben.
    headers: {
        // Wir teilen dem Server mit, dass der Inhalt unserer Anfrage JSON-Daten enthält.
        'Content-Type': 'application/json',
        // Hier geben wir an, wie viele Bytes unsere JSON-Daten groß sind.
        // Buffer.byteLength(data) berechnet die genaue Größe des Strings.
        'Content-Length': Buffer.byteLength(data)
    }
};

// Mit http.request() erstellen wir die HTTP-Anfrage.
const req = http.request(options, (res) => {
    let body = '';

    // "data" wird ausgelöst, wenn ein Teil der Antwort vom Server bei uns ankommt.
    //'data' :der Name des Events
    // es ist ein callback funktion
    res.on('data', (chunk) => {
        // "chunk" enthält einen Teil der Server-Antwort.
        body += chunk;
    });

    // "end" wird ausgelöst, wenn die komplette Antwort empfangen wurde.
    res.on('end', () => {
        console.log('Status:', res.statusCode);

        // Hier wird der Inhalt der Server-Antwort ausgegeben.
        console.log('Antwort:', body);
    });
});

// Hier behandeln wir mögliche Fehler bei der HTTP-Anfrage.
req.on('error', (error) => {
    // Der Fehler wird in der Konsole angezeigt.
    console.error('Fehler:', error);
});

// Diese Daten werden also an den Server geschickt.
req.write(data);
// Mit req.end() wird die Anfrage abgeschlossen
req.end();