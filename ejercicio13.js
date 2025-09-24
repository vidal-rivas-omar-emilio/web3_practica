//Proporcione un ejemplo concreto donde el anidamiento de promesas se puede
//reescribir mejor con async/await haciendo el código más limpio y mantenible.
function obtenerNumero() {
  return Promise.resolve(5);
}

async function duplicarNumero() {
  try {
    const numero = await obtenerNumero();
    const resultado = numero * 2;
    console.log('Resultado:', resultado);
  } catch (err) {
    console.error('Error:', err);
  }
}

duplicarNumero();
console.log("Omar Emilio Vidao Rivas,  13087838, informatica, programacion web3 fecha:24-sep-2025")