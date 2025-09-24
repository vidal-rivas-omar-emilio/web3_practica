//Crear una función que cuente cuántas veces aparece cada vocal en un texto y devuelva el
//resultado en un objeto
const contarVocales = (texto) => {
    const resultado = { a: 0, e: 0, i: 0, o: 0, u: 0 };
    for (let i = 0; i < texto.length; i++) {
        let letra = texto[i].toLowerCase();
        if (letra === 'a' || letra === 'e' || letra === 'i' || letra === 'o' || letra === 'u') {
            resultado[letra]++;
        }
    }
    return resultado;
};
console.log("Omar Emilio Vidao Rivas,  13087838, informatica, programacion web3 fecha:24-sep-2025")
let obj = contarVocales("euforia");
console.log(obj);
