const http = require('http');
const fs = require('fs');
const path = require('path');

// Konfigurasi server
const PORT = 3000;
const HOST = 'localhost';

// Fungsi untuk menentukan Content-Type
function getContentType(filePath) {
    const extname = path.extname(filePath);
    switch (extname) {
        case '.html':
            return 'text/html';
        case '.css':
            return 'text/css';
        case '.js':
            return 'text/javascript';
        case '.png':
            return 'image/png';
        case '.jpg':
        case '.jpeg':
            return 'image/jpeg';
        case '.gif':
            return 'image/gif';
        case '.svg':
            return 'image/svg+xml';
        case '.ico':
            return 'image/x-icon';
        default:
            return 'text/plain';
    }
}

// Membuat server
const server = http.createServer((req, res) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    // Menentukan file yang diminta
    let filePath = path.join(__dirname, 'public', req.url === '/' ? 'index.html' : req.url);
    
    // Membaca file
    fs.readFile(filePath, (err, content) => {
        if (err) {
            if (err.code === 'ENOENT') {
                // File tidak ditemukan - 404
                fs.readFile(path.join(__dirname, 'public', '404.html'), (err, content) => {
                    res.writeHead(404, { 'Content-Type': 'text/html' });
                    res.end(content || '<h1>404 - Halaman Tidak Ditemukan</h1>');
                });
            } else {
                // Server error - 500
                res.writeHead(500);
                res.end(`Server Error: ${err.code}`);
            }
        } else {
            // Sukses - 200
            res.writeHead(200, { 'Content-Type': getContentType(filePath) });
            res.end(content);
        }
    });
});

// Menjalankan server
server.listen(PORT, HOST, () => {
    console.log(`🚀 Server berjalan di http://${HOST}:${PORT}`);
    console.log('📁 Serving files dari folder "public"');
    console.log('⏹️  Tekan Ctrl+C untuk menghentikan server');
});