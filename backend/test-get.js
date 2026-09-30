// Das eingebaute Node.js-Modul "http" wird importiert.
// Damit können wir HTTP-Anfragen (z. B. GET oder POST) an einen Server senden.
const http = require('http');

// Hier werden die Einstellungen für unsere HTTP-Anfrage festgelegt.
const options = {
    hostname: 'localhost',
    port: 3000,
    // Das ist der Pfad bzw. die API-Adresse, die wir aufrufen möchten.
    path: '/api/recipes',
    // Wir verwenden die HTTP-Methode GET.
    method: 'GET'
};
// Mit http.request() wird die eigentliche HTTP-Anfrage erstellt.
const req = http.request(options, (res) => {
    let body = '';
    // "data" wird immer dann ausgelöst, wenn ein Teil der Antwort
    // vom Server bei uns ankommt.
    // "chunk" ist ein Teil der Antwort.
    res.on('data', (chunk) => {
        body += chunk;
    });

    // "end" wird ausgelöst, wenn die komplette Antwort vom Server angekommen ist.
    res.on('end', () => {
        console.log('Status:', res.statusCode);
        // Hier geben wir den eigentlichen Inhalt der Antwort aus.
        console.log('Antwort:', body);
    });
});

req.on('error', (error) => {
    console.error('Fehler:', error);
});

// Mit req.end() wird die HTTP-Anfrage abgeschlossen und tatsächlich an den Server gesendet.
req.end();