const fs = require('fs');

console.log("Reading file, please wait...");

fs.readFile('data.txt', 'utf8', (err, data) => {
    if (err) {
        console.error('Erreur de lecture :', err);
        return;
    }
    console.log('Contenu du fichier :\n', data);
    
    // Écriture dans un nouveau fichier (bonus)
    fs.writeFile('copie.txt', 
        `Contenu copié :\n${data}\nDate : ${new Date().toLocaleString()}`,
        (err) => {
            if (err) console.error('Erreur d\'écriture :', err);
            else console.log('Copie créée avec succès !');
        }
    );
});