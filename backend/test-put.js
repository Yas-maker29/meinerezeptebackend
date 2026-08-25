const http = require('http');

const recipeId = '6a8d99f1d58d0b1e2c4e4687';

const data = JSON.stringify({
    ingredients: [
        'Spaghetti',
        'Eier',
        'Parmesan',
        'Speck',
        'Pfeffer'
    ]
});

const options = {
    hostname: 'localhost',
    port: 3000,
    path: `/api/recipes/${recipeId}`,
    method: 'PUT',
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