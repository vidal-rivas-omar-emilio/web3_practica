//Crear una función que determine si una cadena es palíndromo (se lee igual al derecho y
//al revés).
const miFuncion = (cadena) => {
  let invertida = '';
  for (let i = cadena.length - 1; i >= 0; i--) {
    invertida += cadena[i];
  }
  return cadena === invertida;
};
console.log("Omar Emilio Vidao Rivas,  13087838, informatica, programacion web3 fecha:24-sep-2025");
let band1 = miFuncion("oruro");
console.log(band1); // true

let band2 = miFuncion("hola");
console.log(band2); // false