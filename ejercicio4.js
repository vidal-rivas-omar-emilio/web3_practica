//Crear una función que reciba un arreglo de números y devuelva el número mayor y el
//menor, en un objeto.
const miFuncion = (arreglo) => {
    let mayor = arreglo[0];
    let menor = arreglo[0];

    for (let i = 1; i < arreglo.length; i++) {
        let numero = arreglo[i];
        if (numero > mayor) {
            mayor = numero;
        }
        if (numero < menor) {
            menor = numero;
        }
    }

    return { mayor: mayor, menor: menor };
};
console.log("Omar Emilio Vidao Rivas,  13087838, informatica, programacion web3 fecha:24-sep-2025");

let obj = miFuncion([3, 1, 5, 4, 2]);
console.log(obj);