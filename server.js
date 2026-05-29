// Simple Node.js server for development with 404 handling
// Run with: node server.js

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 5500; // Live Server default port
const ROOT_DIR = __dirname;

// MIME types
const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.wav': 'audio/wav',
    '.mp4': 'video/mp4',
    '.woff': 'application/font-woff',
    '.ttf': 'application/font-ttf',
    '.eot': 'application/vnd.ms-fontobject',
    '.otf': 'application/font-otf',
    '.wasm': 'application/wasm',
    '.webp': 'image/webp'
};

function getMimeType(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    return mimeTypes[ext] || 'application/octet-stream';
}

function normalizePath(urlPath) {
    // Remove query string and hash
    let cleanPath = urlPath.split('?')[0].split('#')[0];
    
    // Normalize slashes
    if (cleanPath !== '/' && cleanPath.endsWith('/')) {
        cleanPath = cleanPath.slice(0, -1);
    }
    
    return cleanPath;
}

function getFilePath(urlPath) {
    let filePath = normalizePath(urlPath);
    
    // Default to index.html for root
    if (filePath === '/') {
        filePath = '/index.html';
    }
    
    // If it's a directory path, try index.html
    if (!path.extname(filePath)) {
        filePath = path.join(filePath, 'index.html');
    }
    
    return path.join(ROOT_DIR, filePath);
}

const server = http.createServer((req, res) => {
    const urlPath = req.url;
    
    // Get file path
    const filePath = getFilePath(urlPath);
    
    // Check if file exists
    fs.access(filePath, fs.constants.F_OK, (err) => {
        if (err) {
            // File doesn't exist, return 404
            res.writeHead(404, { 'Content-Type': 'text/plain' });
            res.end('404 Not Found');
        } else {
            // File exists, serve it
            fs.readFile(filePath, (err, data) => {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    res.end('500 Internal Server Error');
                } else {
                    res.writeHead(200, { 'Content-Type': getMimeType(filePath) });
                    res.end(data);
                }
            });
        }
    });
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});


