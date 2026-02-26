
/*
Investigacion: Area de un ciruclo = Pi * R^2
*/

function calculo(Radio){
    return Math.PI * Radio ** 2;
}

function calcularArea(){

   /* //Prueba unitaria
    console.log("Hola desde estilos.js")*/
    let radio = document.getElementById("radio").value;
    let resultado = document.getElementById("resultado");
    if(radio <= 0){
        resultado.innerText = `El radio no puede ser menor o igual a 0`;
    }else{
         let Area = calculo(radio);
         resultado.innerText = `El área del círculo es: ${Area}`;
    }
    //Prueba unitaria 
    console.log(Area)
}




// let pruebaFuncionCalculo = calculo(4);
// console.log(`El área del círculo es: ${pruebaFuncionCalculo}`)

/*
function ejecutar(){
   /* //Prueba unitaria 1
    console.log("Hola sena");

   let respuesta = document.getElementById("respuesta");
   
   respuesta.innerHTML = `<li>Café</li>`;
   }
   */
