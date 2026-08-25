const http = require('http');

const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/recipes',
    method: 'GET'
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

req.end();