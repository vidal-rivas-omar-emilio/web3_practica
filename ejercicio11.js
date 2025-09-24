//Proporcione un ejemplo concreto de encadenamiento de promesas
function sumar(a, b) {
  return Promise.resolve(a + b);
}
sumar(2, 3)
  .then(resultado1 => {
    console.log("Primera suma:", resultado1); 
    return sumar(resultado1, 4);              
  })
  .then(resultado2 => {
    console.log("Segunda suma:", resultado2); 
    return sumar(resultado2, 1);              
  })
  .then(resultadoFinal => {
    console.log("Resultado final:", resultadoFinal); 
  });
console.log("Omar Emilio Vidao Rivas,  13087838, informatica, programacion web3 fecha:24-sep-2025");
