//Crear una función que invierta el orden de las palabras en una frase
const invertirCadena = (texto) => {
    let resultado = '';
    for (let i = texto.length - 1; i >= 0; i--) {
        resultado += texto[i];
    }
    return resultado;
};
console.log("Omar Emilio Vidao Rivas,  13087838, informatica, programacion web3 fecha:24-sep-2025");
let cad= "abcd";
console.log(cad);
console.log(invertirCadena(cad));

