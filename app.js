const contarVocales = (palabra) => {
    const vocales = ["a", "e", "i", "o", "u"];
    let total = 0;

    for (const letra of palabra.toLowerCase()) {
        if (vocales.includes(letra)) {
            total++;
        }
    }

    return total;
};

let cantidad = parseInt(prompt("¿Cuántas palabras deseas ingresar?"));
let palabras = [];

for (let i = 1; i <= cantidad; i++) {
    let palabra = prompt("Ingresa la palabra #" + i);
    palabras.push(palabra);
}

const palabrasUnidas = palabras.join("");
const totalVocales = contarVocales(palabrasUnidas);

console.log("Total de vocales:", totalVocales);

window.alert("¡Listo! Se encontraron " + totalVocales + " vocales en total.");

let resultado = document.getElementById("resultado");
resultado.innerHTML = "Vocales totales: " + totalVocales;