//Proporcione un ejemplo para convertir una promesa en un callback.

function obtenerDatoPromesa() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Dato recibido");
    }, 1000);
  });
}

obtenerDatoPromesa().then(dato => {
  console.log("Con promesa:", dato);
});
function obtenerDatoPromesa() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Dato recibido");
    }, 1000);
  });
}

obtenerDatoPromesa().then(dato => {
  console.log("Con promesa:", dato);
});

function obtenerDatoCallback(callback) {
  obtenerDatoPromesa()
    .then(dato => callback(null, dato)) 
    .catch(error => callback(error));
}

obtenerDatoCallback((err, resultado) => {
  if (err) {
    console.error("Error:", err);
  } else {
    console.log("Con callback:", resultado);
  }
});

console.log("Omar Emilio Vidao Rivas,  13087838, informatica, programacion web3 fecha:24-sep-2025");