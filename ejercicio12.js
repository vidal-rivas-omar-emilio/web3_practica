// Proporcione un ejemplo concreto donde el anidamiento de callbacks se puede
// reescribir mejor con async/await haciendo el código más limpio y mantenible
function obtenerNombre() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve('Omar');
    }, 1000);
  });
}

async function saludar() {
  const nombre = await obtenerNombre();
  console.log('Hola, ' + nombre);
}

saludar();
console.log("Omar Emilio Vidao Rivas,  13087838, informatica, programacion web3 fecha:24-sep-2025");