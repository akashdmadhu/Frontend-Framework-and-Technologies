const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});
    res.write(fs.readFileSync('index.html', 'utf-8'));
    res.end();
});

server.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});