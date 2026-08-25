const http = require('http');

const data = JSON.stringify({
    name: 'Spaghetti Carbonara',
    ingredients: [
        'Spaghetti',
        'Eier',
        'Parmesan',
        'Speck'
    ]
});

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/recipes',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(data)
    }
};

const req = http.request(options, (res) => {
    let body = '';

    res.on('data', (chunk) => {
        body += chunk;
    });

    res.on('end', () => {
        console.log('Status:', res.statusCode);
        console.log('Antwort:', body);
    });
});

req.on('error', (error) => {
    console.error('Fehler:', error);
});

req.write(data);
req.end();