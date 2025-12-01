const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.argv[2] || 8080; // Exercice 8 : port en argument

const server = http.createServer((req, res) => {
    console.log(`Requête reçue : ${req.method} ${req.url}`);
    
    // Route différente selon l'URL
    if (req.url === '/html') {
        // Version HTML (Exercice 3c)
        fs.readFile('message.txt', 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Erreur interne du serveur');
                return;
            }
            
            const html = `
                <!DOCTYPE html>
                <html lang="fr">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Serveur Node.js</title>
                    <style>
                        body { 
                            font-family: Arial, sans-serif; 
                            margin: 40px; 
                            background: #f4f4f4;
                        }
                        .container {
                            max-width: 800px;
                            margin: 0 auto;
                            background: white;
                            padding: 20px;
                            border-radius: 10px;
                            box-shadow: 0 0 10px rgba(0,0,0,0.1);
                        }
                        h1 { color: #333; }
                        p { 
                            line-height: 1.6; 
                            color: #666;
                            font-size: 18px;
                        }
                        footer { 
                            margin-top: 30px; 
                            padding-top: 20px;
                            border-top: 1px solid #ddd;
                            color: #888;
                            font-style: italic;
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <h1>Serveur Node.js - Exercice TP</h1>
                        <p>${data.replace(/\n/g, '<br>')}</p>
                        <footer>
                            Serveur créé avec Node.js - ${new Date().toLocaleDateString()}
                        </footer>
                    </div>
                </body>
                </html>
            `;
            
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(html);
        });
    } else if (req.url === '/file') {
        // Lecture et envoi du fichier (Exercice 3b)
        fs.readFile('message.txt', 'utf8', (err, data) => {
            if (err) {
                res.writeHead(404, { 'Content-Type': 'text/plain' });
                res.end('Fichier non trouvé');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end(data);
        });
    } else {
        // Page d'accueil simple (Exercice 3a/4)
        const message = "Serveur mis à jour sans redémarrage manuel (avec nodemon)";
        res.writeHead(200, { 
            'Content-Type': 'text/plain',
            'X-Powered-By': 'Node.js'
        });
        res.end(`Bonjour depuis mon serveur Node.js !\n\n${message}\n\n` +
                `Visitez /html pour la version HTML\n` +
                `Visitez /file pour le contenu du fichier texte`);
    }
});

server.listen(PORT, () => {
    console.log(`Serveur en écoute sur http://localhost:${PORT}`);
    console.log(`Arguments reçus : ${process.argv.join(', ')}`);
    console.log(`Port utilisé : ${PORT}`);
});