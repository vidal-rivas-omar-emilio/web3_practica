//Proporcione un ejemplo para migrar una función con promesas a async/await
function obtenerNumero() {
  return Promise.resolve(5);
}

function duplicarNumero(numero) {
  return Promise.resolve(numero * 2);
}

async function ejecutar() {
  const numero = await obtenerNumero();
  const resultado = await duplicarNumero(numero);
  console.log("Resultado final:", resultado); // 10
}

ejecutar();

console.log("Omar Emilio Vidao Rivas,  13087838, informatica, programacion web3 fecha:24-sep-2025");