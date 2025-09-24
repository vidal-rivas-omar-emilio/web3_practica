//Crear una función que reciba un arreglo de números y devuelva en un objeto a los pares
//e impares:
function separar(arreglo) {
    let pares = [];
    let impares = [];
    for (let i = 0; i < arreglo.length; i++) {
        let e = arreglo[i];
        if (e % 2 === 0) {
            pares[pares.length] = e; 
        } else {
            impares[impares.length] = e;
        }
    }
    return { pares: pares, impares: impares };
}

async function miFuncionPromesa(arreglo) {
    return new Promise(function(resolve) {
        let resultado = separar(arreglo);
        resolve(resultado);
    });
}

async function miFuncion() {
    let obj = await miFuncionPromesa([1, 2, 3, 4, 5]);
    console.log(obj); 
}
console.log("Omar Emilio Vidao Rivas,  13087838, informatica, programacion web3 fecha:24-sep-2025")

miFuncion();


