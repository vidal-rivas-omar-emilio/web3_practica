// Crear una promesa que devuelva el mensaje de exito despues de 3 segundos
const promesa = new Promise((resolve, reject)=>{
    setTimeout(() => {
        resolve(`operacion exitosa despues de 3 segundos`)
  }, 3000); 
});
promesa.then((mensaje)=>{
    console.log(mensaje)
})
console.log("Omar Emilio Vidao Rivas,  13087838, informatica, programacion web3 fecha:24-sep-2025");
