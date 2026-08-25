const http = require('http');

const recipeId = '6a8d94717e3c20f0c1aab56a';

const options = {
    hostname: 'localhost',
    port: 3000,
    path: `/api/recipes/${recipeId}`,
    method: 'DELETE'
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