//¿Cuando es conveniente utilizar un callback, y cuando es necesario utilizar una
//promesa?
//cuando usar call back
//Cuando la operación es simple y rápida, como leer un valor local o ejecutar una función inmediata.
function saludar(nombre, callback) {
  callback("Hola " + nombre);
}

saludar("Ana", mensaje => {
  console.log(mensaje);
});
//cuando usar promesas
//Cuando la operación es asincrónica y puede tardar (como llamadas a APIs, lectura de archivos, temporizadores).
function obtenerDatos() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Datos obtenidos");
    }, 1000);
  });
}

obtenerDatos().then(mensaje => {
  console.log(mensaje);
});

