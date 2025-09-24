//Realizar un código para ejecutar una función callback después 2 segundos.
const f=(mensaje,callback)=> {
    setTimeout(() => {
        console.log(`${mensaje}`)
    callback();
  }, 2000);  
}
const flecha=()=>{
  console.log('¡Ejecutado después de 2 segundos!');
};
console.log("Omar Emilio Vidao Rivas,  13087838, informatica, programacion web3 fecha:24-sep-2025");
f("hola mundo",flecha);

