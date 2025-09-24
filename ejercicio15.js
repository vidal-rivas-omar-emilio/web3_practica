//Proporcione un ejemplo para convertir un callback en una promesa.
function sumarConCallback(a, b, callback) {
  setTimeout(() => {
    const resultado = a + b;
    callback(resultado);
  }, 500);
}

sumarConCallback(2, 3, resultado => {
  console.log("Resultado con callback:", resultado);
});

function sumarConPromesa(a, b) {
  return new Promise(resolve => {
    setTimeout(() => {
      const resultado = a + b;
      resolve(resultado);
    }, 500);
  });
}

sumarConPromesa(2, 3).then(resultado => {
  console.log("Resultado con promesa:", resultado);
});

console.log("Omar Emilio Vidao Rivas,  13087838, informatica, programacion web3 fecha:24-sep-2025");