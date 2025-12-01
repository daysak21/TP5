const calcul = require('./calcul');

console.log("=== Tests du module calcul ===");
console.log(`10 + 5 = ${calcul.addition(10, 5)}`);
console.log(`10 - 5 = ${calcul.soustraction(10, 5)}`);
console.log(`10 × 5 = ${calcul.multiplication(10, 5)}`);
console.log(`10 ÷ 5 = ${calcul.division(10, 5)}`);

try {
    console.log(`10 ÷ 0 = ${calcul.division(10, 0)}`);
} catch (error) {
    console.error(`Erreur : ${error.message}`);
}

// Tests supplémentaires
const nombres = [2, 4, 6, 8];
let resultat = nombres[0];
for (let i = 1; i < nombres.length; i++) {
    resultat = calcul.addition(resultat, nombres[i]);
}
console.log(`\nSomme de [${nombres}] = ${resultat}`);